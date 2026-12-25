"use client";
import { useState, useEffect } from "react";
import { directory, profile } from "@/data/profile";
import { Arrow } from "./ui/Elements";

function signal(event: string, index: number) {
  window.dispatchEvent(new CustomEvent(event, { detail: index }));
}
export function StackLinks() {
  return (
    <div
      role="group"
      aria-label="Explore technical skills"
      className="layer-links"
    >
      {directory.slice(0, 3).map(([name], i) => (
        <a
          key={name}
          href="#skills"
          aria-label={"Explore " + name + " skills"}
          onFocus={() => signal("layerHover", i)}
          onBlur={() => signal("layerHover", -1)}
          onPointerEnter={() => signal("layerHover", i)}
          onPointerLeave={() => signal("layerHover", -1)}
          onClick={() => {
            signal("layerHover", -1);
            signal("selectSkill", i);
            document
              .getElementById("skill-" + i)
              ?.focus({ preventScroll: true });
          }}
        >
          <span>
            <i aria-hidden="true" />
            {name}
          </span>
        </a>
      ))}
    </div>
  );
}

export function Skills() {
  const [selected, setSelected] = useState(0);
  useEffect(() => {
    const handle = (event: Event) => {
      const i = (event as CustomEvent<number>).detail;
      setSelected(i);
      signal("skill", i);
    };
    window.addEventListener("selectSkill", handle);
    return () => window.removeEventListener("selectSkill", handle);
  }, []);
  const select = (index: number) => {
    setSelected(index);
    window.dispatchEvent(new CustomEvent("skill", { detail: index }));
  };
  return (
    <div className="skills-table">
      {directory.map(([name, list], i) => (
        <div className={"skill " + (selected === i ? "chosen" : "")} key={name}>
          <h3>
            <button
              type="button"
              id={"skill-" + i}
              aria-expanded={selected === i}
              aria-controls={"stack" + i}
              onPointerMove={(e) => {
                if (
                  e.pointerType === "mouse" &&
                  selected !== i &&
                  (e.movementX !== 0 || e.movementY !== 0) &&
                  matchMedia("(hover:hover)").matches
                )
                  select(i);
              }}
              onClick={() =>
                select(
                  selected === i && !matchMedia("(hover:hover)").matches
                    ? -1
                    : i,
                )
              }
            >
              <span className="index">0{i + 1} /</span>
              <span className="skill-title">{name}</span>
              <span className="plus" aria-hidden="true" />
            </button>
          </h3>
          <div
            id={"stack" + i}
            className="technology-list"
            aria-hidden={selected !== i}
          >
            <ul>
              {list.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}
export function CopyEmail() {
  const [label, setLabel] = useState("Copy email");
  return (
    <div className="email flex flex-wrap items-center gap-6">
      <a href={"mailto:" + profile.email}>
        {profile.email} <Arrow />
      </a>
      <button
        aria-live="polite"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(profile.email);
            setLabel("Copied");
          } catch {
            setLabel("Select the address to copy it");
          }
          setTimeout(() => setLabel("Copy email"), 2500);
        }}
      >
        {label}
      </button>
    </div>
  );
}
export function PrintResume() {
  return (
    <button className="action" onClick={() => window.print()}>
      Print / Save PDF
    </button>
  );
}
