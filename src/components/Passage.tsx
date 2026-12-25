"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";

type Trip = {
  slug: string;
  back: boolean;
  timer: number;
  resolve?: () => void;
  transition?: ViewTransition;
  shared?: HTMLImageElement;
};

function clear(trip: Trip) {
  window.clearTimeout(trip.timer);
  trip.resolve?.();
  trip.shared?.style.removeProperty("view-transition-name");
  document.documentElement.classList.remove("travelling");
  document.dispatchEvent(new Event("passageend"));
}

export default function Passage() {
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
    const cancel = () => {
      const active = trip.current;
      if (!active) return;
      trip.current = null;
      active.transition?.skipTransition();
      clear(active);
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
      if (!a) return;
      const slug = a.dataset.project || a.dataset.return;
      if (!slug) return;
      e.preventDefault();
      cancel();
      const back = !!a.dataset.return;
      const target = back ? "/" : a.pathname;
      const active: Trip = {
        slug, back,
        timer: window.setTimeout(() => {
          cancel();
          location.assign(a.href);
        }, 5000),
      };
      trip.current = active;
      const push = () => router.push(target, { scroll: false });
      if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
        push();
        return;
      }
      // Let the browser capture the exact pixels on screen, including the
      // scrolled water scene. Never move an offscreen cover across the text.
      const image = back
        ? document.querySelector<HTMLImageElement>(".detail-image")
        : a.closest(".project, .preview")?.querySelector<HTMLImageElement>(".cover img, .preview-image");
      const rect = image?.getBoundingClientRect();
      if (image?.naturalWidth && rect && rect.bottom > 0 && rect.top < innerHeight) {
        image.style.viewTransitionName = "artwork";
        active.shared = image;
      }
      document.documentElement.classList.add("travelling");
      active.transition = document.startViewTransition(() =>
        new Promise<void>((resolve) => {
          if (trip.current !== active) return resolve();
          active.resolve = resolve;
          push();
        }),
      );
      active.transition.finished.finally(() => {
        if (trip.current !== active) return;
        clear(active);
        trip.current = null;
      });
    };
    document.addEventListener("click", begin);
    window.addEventListener("popstate", cancel);
    window.addEventListener("pagehide", cancel);
    return () => {
      document.removeEventListener("click", begin);
      window.removeEventListener("popstate", cancel);
      window.removeEventListener("pagehide", cancel);
      cancel();
    };
  }, [router]);

  useLayoutEffect(() => {
    const current = trip.current;
    if (!current) return;
    let frame = 0;
    const land = () => {
      if (trip.current !== current) return;
      const card = current.back ? document.getElementById(current.slug) : null;
      const image = current.back
        ? card?.querySelector<HTMLImageElement>(".cover img")
        : document.querySelector<HTMLImageElement>(".detail-image");
      if (!image) {
        frame = requestAnimationFrame(land);
        return;
      }
      window.clearTimeout(current.timer);
      const top = card ? card.getBoundingClientRect().top + scrollY - innerHeight * 0.18 : 0;
      window.scrollTo({ top: Math.max(0, top), behavior: "instant" });
      const focus = card?.querySelector<HTMLElement>(".project-copy a") ||
        document.querySelector<HTMLElement>(".detail h1");
      if (focus) {
        if (!card) focus.tabIndex = -1;
        focus.focus({ preventScroll: true });
      }
      if (current.shared) {
        current.shared.style.removeProperty("view-transition-name");
        const bounds = image.getBoundingClientRect();
        if (bounds.bottom > 0 && bounds.top < innerHeight) {
          current.shared = image;
          image.style.viewTransitionName = "artwork";
        }
      }
      // Resolve in the layout phase so the first destination frame already
      // has its final scroll position, focus and shared image.
      if (current.resolve) current.resolve();
      else trip.current = null;
    };
    land();
    return () => cancelAnimationFrame(frame);
  }, [path]);
  return null;
}
