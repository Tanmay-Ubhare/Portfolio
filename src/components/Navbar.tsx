"use client";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { Mark, Arrow } from "./ui/Elements";
import { anchors } from "@/lib/scene";
const links = [
  ["Work", "work"],
  ["About", "about"],
  ["Experience", "experience"],
  ["Contact", "contact"],
];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("intro");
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
      let i = 0;
      while (
        i < 5 &&
        sections[i + 1].getBoundingClientRect().top < innerHeight * 0.43
      )
        i++;
      setActive(anchors[i]);
      document.documentElement.style.setProperty(
        "--progress",
        String(top / (document.body.scrollHeight - innerHeight || 1)),
      );
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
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
  return (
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
      <div className="track" aria-hidden="true" />
    </header>
  );
}
