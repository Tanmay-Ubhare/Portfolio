"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";

type Trip = { slug: string; back: boolean; href: string; timer: number };

// The stage is part of the root layout so it survives a route change.
// Both the text link and artwork use the same cover as their starting frame.
export default function Passage() {
  const stage = useRef<HTMLDivElement>(null);
  const trip = useRef<Trip | null>(null);
  const path = usePathname();
  const router = useRouter();

  useEffect(() => {
    const el = stage.current!,
      panel = el.firstElementChild as HTMLElement;
    const clear = () => {
      if (trip.current) window.clearTimeout(trip.current.timer);
      trip.current = null;
      gsap.killTweensOf([el, panel]);
      el.hidden = true;
      document.documentElement.classList.remove("travelling");
    };
    const begin = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.shiftKey ||
        e.ctrlKey ||
        e.altKey ||
        !(e.target instanceof Element)
      )
        return;
      const a = e.target.closest<HTMLAnchorElement>(
        "a[data-project],a[data-return]",
      );
      if (!a || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (trip.current) {
        e.preventDefault();
        return;
      }
      const slug = a.dataset.project || a.dataset.return;
      if (!slug) return;
      const back = !!a.dataset.return;
      const card = back
        ? document.querySelector<HTMLElement>(".detail-image")
        : a.closest(".project")?.querySelector<HTMLElement>(".cover");
      const image = card?.matches("img")
        ? (card as HTMLImageElement)
        : card?.querySelector("img");
      const src = a.dataset.art || image?.currentSrc || image?.src;
      if (!src) return;
      e.preventDefault();
      const href = a.href;
      const target = back ? "/" : a.pathname;
      if (
        card &&
        card.getBoundingClientRect().bottom > 0 &&
        card.getBoundingClientRect().top < innerHeight
      ) {
        const rect = card.getBoundingClientRect();
        gsap.set(panel, {
          x: rect.left,
          y: rect.top,
          width: rect.width,
          height: rect.height,
          opacity: 1,
        });
      } else {
        gsap.set(panel, {
          x: 0,
          y: innerHeight,
          width: innerWidth,
          height: innerHeight,
          opacity: 1,
        });
      }
      panel.style.backgroundImage = "url(" + JSON.stringify(src) + ")";
      el.hidden = false;
      document.documentElement.classList.add("travelling");
      const timer = window.setTimeout(() => {
        clear();
        location.assign(href);
      }, 5000);
      trip.current = { slug, back, href, timer };
      router.prefetch(target);
      gsap.fromTo(
        el,
        { backgroundColor: "rgba(1,7,25,0)" },
        { backgroundColor: "rgba(1,7,25,1)", duration: 0.36 },
      );
      gsap.to(panel, {
        x: 0,
        y: 0,
        width: innerWidth,
        height: innerHeight,
        duration: 0.49,
        ease: "power3.inOut",
        onComplete: () => {
          if (trip.current) router.push(target, { scroll: false });
        },
      });
    };
    document.addEventListener("click", begin);
    window.addEventListener("popstate", clear);
    window.addEventListener("pagehide", clear);
    return () => {
      document.removeEventListener("click", begin);
      window.removeEventListener("popstate", clear);
      window.removeEventListener("pagehide", clear);
      clear();
    };
  }, [router]);

  useLayoutEffect(() => {
    const current = trip.current;
    const el = stage.current;
    if (!current || !el) return;
    const panel = el.firstElementChild as HTMLElement;
    let frame = 0;
    const land = () => {
      if (trip.current !== current) return;
      const card = current.back ? document.getElementById(current.slug) : null;
      const end = current.back
        ? card?.querySelector(".cover")
        : document.querySelector(".detail-image");
      if (!end) {
        frame = requestAnimationFrame(land);
        return;
      }
      const destination = card
        ? Math.max(
            0,
            card.getBoundingClientRect().top + scrollY - innerHeight * 0.18,
          )
        : 0;
      window.scrollTo({ top: destination, behavior: "instant" });
      const rect = end.getBoundingClientRect();
      const focus =
        card?.querySelector<HTMLElement>(".project-copy a") ||
        document.querySelector<HTMLElement>(".detail h1");
      if (focus) {
        if (!card) focus.tabIndex = -1;
        focus.focus({ preventScroll: true });
      }
      gsap.to(el, {
        backgroundColor: "rgba(1,7,25,0)",
        duration: 0.47,
        ease: "power2.out",
      });
      gsap.to(panel, {
        x: rect.left,
        y: rect.top,
        width: rect.width,
        height: rect.height,
        duration: 0.62,
        ease: "power3.inOut",
        onComplete: () => {
          gsap.to(panel, {
            opacity: 0,
            duration: 0.12,
            onComplete: () => {
              window.clearTimeout(current.timer);
              el.hidden = true;
              trip.current = null;
              document.documentElement.classList.remove("travelling");
            },
          });
        },
      });
      if (!card) {
        gsap.fromTo(
          ".case-title > *",
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.52,
            delay: 0.15,
            stagger: 0.062,
            ease: "power3.out",
            clearProps: "opacity,transform",
          },
        );
      }
    };
    frame = requestAnimationFrame(land);
    return () => cancelAnimationFrame(frame);
  }, [path]);
  return (
    <div ref={stage} className="passage" aria-hidden="true" hidden>
      <div />
    </div>
  );
}
