"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "@/lib/scene";

export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const exhibits = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        entry.target.closest(".project")?.classList.toggle("in-view", entry.isIntersecting);
      }
    }, { rootMargin: "0px 0px -48px 0px" });
    document.querySelectorAll(".workflow").forEach((item) => exhibits.observe(item));
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({
        lerp: 0.11,
        anchors: { offset: 0 },
        syncTouch: false,
        allowNestedScroll: true,
        prevent: () => document.body.classList.contains("menu-open"),
      });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (seconds: number) => lenis.raf(seconds * 1000);
      gsap.ticker.lagSmoothing(0);
      gsap.ticker.add(tick);
      gsap.to(".gallery", {
        autoAlpha: 0,
        ease: "none",
        scrollTrigger: {
          trigger: "#intro",
          start: "top top",
          end: "27% top",
          scrub: true,
        },
      });
      gsap.to(".hero-copy", {
        yPercent: -11,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: "#intro",
          start: "top top",
          end: "82% top",
          scrub: true,
        },
      });
      document.querySelectorAll(".reveal").forEach((node) => {
        gsap.from(node, {
          clipPath: "inset(0 0 100% 0)",
          duration: motion.enter,
          ease: "power3.out",
          scrollTrigger: { trigger: node, start: "top 93%", once: true },
        });
      });
      const handlers: Array<() => void> = [];
      const root = document.documentElement;
      let timer = 0;
      const finish = () => {
        window.clearTimeout(timer);
        root.classList.remove("surfacing");
      };
      const ascend = (event: MouseEvent) => {
        if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey ||
            event.shiftKey || event.altKey || !(event.target instanceof Element) ||
            !event.target.closest('a[href="#intro"]') || scrollY < innerHeight) return;
        // Handle the long ascent before Lenis handles ordinary anchors on window.
        event.preventDefault();
        event.stopPropagation();
        finish();
        root.classList.add("surfacing");
        timer = window.setTimeout(finish, 1900);
        lenis.scrollTo(0, {
          duration: 1.45,
          easing: (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
          onComplete: () => {
            finish();
            history.replaceState(history.state, "", "#intro");
            document.getElementById("intro")?.focus({ preventScroll: true });
          },
        });
      };
      document.addEventListener("click", ascend);
      handlers.push(() => {
        document.removeEventListener("click", ascend);
        finish();
      });
      if (matchMedia("(hover:hover) and (pointer:fine)").matches) {
        document
          .querySelectorAll<HTMLElement>(".magnetic")
          .forEach((node) => {
            const move = (e: PointerEvent) => {
              const box = node.getBoundingClientRect();
              const dx = (e.clientX - box.left) / box.width - 0.5,
                dy = (e.clientY - box.top) / box.height - 0.5;
              gsap.to(node, {
                x: dx * 13,
                y: dy * 9,
                ease: "power2.out",
                duration: motion.hover,
                overwrite: "auto",
              });
            };
            const reset = () =>
              gsap.to(node, {
                x: 0,
                y: 0,
                duration: motion.hover,
              });
            node.addEventListener("pointermove", move);
            node.addEventListener("pointerleave", reset);
            handlers.push(() => {
              node.removeEventListener("pointermove", move);
              node.removeEventListener("pointerleave", reset);
            });
          });
      }
      return () => {
        handlers.forEach((fn) => fn());
        gsap.ticker.remove(tick);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
      };
    });
    return () => {
      exhibits.disconnect();
      media.revert();
    };
  }, []);
  return null;
}
