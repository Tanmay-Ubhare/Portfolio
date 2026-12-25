"use client";
import { useState, type CSSProperties } from "react";
import { useRouter } from "next/navigation";
import { directory, profile } from "@/data/profile";
import { Arrow } from "./ui/Elements";

const examples = [
  { slug: "innovality-it", label: "Explore the Innovality IT redesign" },
  { slug: "ai-chatbot", label: "See how AI Chatbot streams replies" },
  { slug: "advocate-diary", label: "Explore case records in Advocate Diary" },
];

type Destination = { slug: string; title: string; cover: string };

export function ProjectCompass({ items }: { items: Destination[] }) {
  const router = useRouter();
  const [selected, setSelected] = useState(0);
  const project = items[selected];
  const step = 360 / items.length;
  const heading = (selected + 0.5) * step;

  function pointTo(index: number) {
    const next = (index + items.length) % items.length;
    if (next === selected) return;
    setSelected(next);
    router.prefetch("/projects/" + items[next].slug + "/");
  }

  return (
    <div role="group" className="compass" aria-label="Project compass">
      <div
        className="compass-face"
        style={{ "--heading": heading + "deg" } as CSSProperties}
        onKeyDown={(e) => {
          if (!["ArrowLeft", "ArrowRight", "ArrowDown", "ArrowUp"].includes(e.key)) return;
          e.preventDefault();
          const move = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1;
          const buttons = Array.from(e.currentTarget.querySelectorAll("button"));
          const current = buttons.findIndex((button) => button === e.target);
          const index = (current + move + items.length) % items.length;
          pointTo(index);
          buttons[index].focus({ preventScroll: true });
        }}
        onClick={(e) => {
          if (e.target !== e.currentTarget) return;
          const rect = e.currentTarget.getBoundingClientRect();
          const dx = e.clientX - rect.left - rect.width / 2;
          const dy = e.clientY - rect.top - rect.height / 2;
          if (Math.hypot(dx, dy) < rect.width * 0.08) return;
          pointTo(Math.floor(Math.atan2(dx, -dy) * 180 / Math.PI / step));
        }}
      >
        {items.map((item, index) => {
          const angle = (index + 0.5) * step * Math.PI / 180;
          return (
            <button
              key={item.slug}
              type="button"
              className="bearing"
              aria-label={"Select " + item.title}
              aria-pressed={selected === index}
              style={{
                left: (50 + 33.5 * Math.sin(angle)).toFixed(3) + "%",
                top: (50 - 33.5 * Math.cos(angle)).toFixed(3) + "%",
              }}
              onClick={() => pointTo(index)}
            >
              {String(index + 1).padStart(2, "0")}
            </button>
          );
        })}
      </div>
      <div className="compass-readout">
        <button type="button" aria-label="Previous project" onClick={() => pointTo(selected - 1)}>
          <Arrow direction="back" />
        </button>
        <a
          data-project={project.slug}
          data-art={project.cover}
          href={"/projects/" + project.slug + "/"}
          aria-live="polite"
          aria-atomic="true"
        >
          <span>
            <span className="small">Project {String(selected + 1).padStart(2, "0")}</span>
            {project.title}
          </span>
          <Arrow />
        </a>
        <button type="button" aria-label="Next project" onClick={() => pointTo(selected + 1)}>
          <Arrow direction="right" />
        </button>
      </div>
    </div>
  );
}

export function Skills() {
  const [selected, select] = useState(0);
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
                  !document.activeElement?.matches(".skill-example a:focus-visible") &&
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
              {examples[i] && (
                <li className="skill-example">
                  <a href={"/projects/" + examples[i].slug + "/"} tabIndex={selected === i ? 0 : -1}>
                    {examples[i].label} <Arrow direction="right" />
                  </a>
                </li>
              )}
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
