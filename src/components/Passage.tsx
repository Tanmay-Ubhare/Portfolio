"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";

type Trip = { slug: string; back: boolean; timer: number };

// The stage is part of the root layout so it survives a route change.
// Both the text link and artwork use the same cover as their starting frame.
export default function Passage() {
  const stage = useRef<HTMLDivElement>(null);
  const trip = useRef<Trip | null>(null);
  const path = usePathname();
  const router = useRouter();

  // Warm nearby case studies before activation, including keyboard navigation.
  useEffect(() => {
    const seen = new Set<string>();
    const warm = (link: HTMLAnchorElement) => {
      const target = link.pathname;
      if (seen.has(target)) return;
      seen.add(target);
      router.prefetch(target);
      if (link.dataset.art) {
        const image = new Image();
        image.fetchPriority = "low";
        image.src = link.dataset.art;
      }
    };
    const selector = "a[data-project], a[data-return]";
    const observe = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) warm(entry.target as HTMLAnchorElement);
      }
    }, { rootMargin: "240px" });
    document.querySelectorAll(selector).forEach((link) => observe.observe(link));
    const intent = (e: Event) => {
      const link = e.target instanceof Element && e.target.closest<HTMLAnchorElement>(selector);
      if (link) warm(link);
    };
    document.addEventListener("pointerover", intent);
    document.addEventListener("focusin", intent);
    return () => {
      observe.disconnect();
      document.removeEventListener("pointerover", intent);
      document.removeEventListener("focusin", intent);
    };
  }, [path, router]);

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
      if (trip.current) clear();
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
      const rect = card?.getBoundingClientRect();
      const visible = rect && rect.bottom > 0 && rect.top < innerHeight;
      gsap.set(panel, {
        x: visible ? rect.left : 0,
        y: visible ? rect.top : 0,
        width: visible ? rect.width : innerWidth,
        height: visible ? rect.height : innerHeight,
        opacity: visible ? 1 : 0,
        backgroundImage: "url(" + JSON.stringify(src) + ")",
      });
      el.hidden = false;
      document.documentElement.classList.add("travelling");
      const timer = window.setTimeout(() => {
        clear();
        location.assign(href);
      }, 5000);
      trip.current = { slug, back, timer };
      // Start navigation on the click. The artwork travels only as far as
      // the destination image, without a blocking full-screen interlude.
      router.push(target, { scroll: false });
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
      gsap.to(panel, {
        x: rect.left,
        y: rect.top,
        width: rect.width,
        height: rect.height,
        duration: 0.28,
        ease: "power2.out",
        onComplete: () => {
          window.clearTimeout(current.timer);
          el.hidden = true;
          trip.current = null;
          document.documentElement.classList.remove("travelling");
        },
      });
      if (!card) {
        gsap.fromTo(
          ".case-title",
          { opacity: 0.65, y: 8 },
          { opacity: 1, y: 0, duration: 0.2, clearProps: "opacity,transform" },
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
