"use client";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { Mark, Arrow } from "./ui/Elements";
import { anchors, depthAt, stations } from "@/lib/scene";
const links = [
  ["Work", "work"],
  ["About", "about"],
  ["Experience", "experience"],
  ["Contact", "contact"],
];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("intro");
  const gauge = useRef<HTMLDivElement>(null);
  const compact = useRef<HTMLSpanElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    let last = scrollY;
    const sections = anchors.map((id) => document.getElementById(id)!);
    const check = () => {
      const top = scrollY;
      if (!header.current) return;
      header.current.classList.toggle("solid", top > 56);
      if (Math.abs(top - last) > 5 || top < 100) {
        header.current.classList.toggle(
          "hidden-nav",
          top > innerHeight * 0.78 &&
            top > last &&
            !header.current.matches(":focus-within"),
        );
        last = top;
      }
      const limit = document.documentElement.scrollHeight - innerHeight;
      const offsets = sections.map((el) => Math.min(limit, el.getBoundingClientRect().top + top));
      const meters = Math.round(depthAt(top, offsets));
      const reading = meters + " m";
      if (compact.current && compact.current.textContent !== reading) {
        compact.current.textContent = reading;
        gauge.current!.querySelector(".reading")!.textContent = reading;
      }
      document.documentElement.style.setProperty("--dive", String(meters / 1000));
      let i = 0;
      while (i < offsets.length - 1 && offsets[i + 1] < top + innerHeight * 0.43) i++;
      const progress = i === offsets.length - 1 ? i : i + Math.max(0, (top - offsets[i]) / Math.max(1, offsets[i + 1] - offsets[i]));
      gauge.current?.style.setProperty("--level", String(progress / (offsets.length - 1)));
      setActive(anchors[i]);
    };
    check();
    const observer = new ResizeObserver(check);
    sections.forEach((section) => observer.observe(section));
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty("--dive");
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);
  useEffect(() => {
    if (!open) return;
    const close = () => {
      setOpen(false);
      toggle.current?.focus();
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab") {
        const focusable =
          header.current!.querySelectorAll<HTMLElement>("a,button");
        const start = focusable[0],
          end = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === start) {
          e.preventDefault();
          end.focus();
        } else if (!e.shiftKey && document.activeElement === end) {
          e.preventDefault();
          start.focus();
        }
      }
    };
    const wide = matchMedia("(min-width: 701px)");
    wide.addEventListener("change", close);
    document.body.classList.add("menu-open");
    window.addEventListener("keydown", key);
    return () => {
      wide.removeEventListener("change", close);
      document.body.classList.remove("menu-open");
      window.removeEventListener("keydown", key);
    };
  }, [open]);
  const depthLinks = anchors.map((id, i) => (
    <a
      key={id}
      href={"#" + id}
      aria-current={active === id ? "location" : undefined}
      aria-label={stations[i][0] + " · " + stations[i][1] + " metres"}
      onClick={() => document.getElementById("depth-menu")?.hidePopover?.()}
    >
      <span>{stations[i][0]}</span>
      <small>{stations[i][1]} m</small>
    </a>
  ));
  return (
    <>
      <header
        ref={header}
        className={
          "header frame flex items-center justify-between " +
          (open ? "expanded" : "")
        }
      >
        <a
          href="#intro"
          aria-label="Tanmay Ubhare, back to top"
          onClick={() => setOpen(false)}
        >
          <Mark />
        </a>
        <button className="depth-compact" type="button" popoverTarget="depth-menu" aria-label="Navigate by depth">
          <span ref={compact}>0 m</span> <Arrow direction="down" />
        </button>
        <button
          type="button"
          className="toggle"
          onClick={() => setOpen(!open)}
          ref={toggle}
          aria-controls="nav"
          aria-expanded={open}
        >
          {open ? "Close" : "Menu"}
          <span aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
        <nav id="nav" aria-label="Main" className="nav flex items-center">
          {links.map(([name, id], i) => (
            <a
              key={id}
              style={{ transitionDelay: open ? i * 0.045 + "s" : "0s" }}
              className="navlink"
              href={"#" + id}
              aria-current={
                active === id || (id === "about" && active === "skills")
                  ? "location"
                  : undefined
              }
              onClick={() => setOpen(false)}
            >
              {name}
            </a>
          ))}
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener"
            onClick={() => setOpen(false)}
            className="nav-resume flex items-center"
          >
            Résumé <Arrow />
          </a>
        </nav>
      </header>
      <div role="group" className="depth-gauge" aria-label="Navigate by depth" ref={gauge}>
        <span className="reading">0 m</span>
        <div className="depth-scale">{depthLinks}</div>
      </div>
      <div id="depth-menu" popover="auto" aria-label="Depth navigation">
        {depthLinks}
      </div>
    </>
  );
}
