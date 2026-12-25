"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { directory, profile } from "@/data/profile";
import { Arrow } from "./ui/Elements";

const examples = [
  { slug: "innovality-it", label: "Explore the Innovality IT redesign" },
  { slug: "ai-chatbot", label: "See how AI Chatbot streams replies" },
  { slug: "advocate-diary", label: "Explore case records in Advocate Diary" },
];

type Destination = { slug: string; title: string; cover: string };

export function ProjectGallery({ items }: { items: Destination[] }) {
  // Keep the turn count continuous when crossing the first/last boundary.
  const [turn, setTurn] = useState(0);
  const start = useRef<number | null>(null);
  const count = items.length;
  const index = ((turn % count) + count) % count;
  const project = items[index];
  const step = (direction: number) => setTurn((value) => value + direction);
  return (
    <div
      className="gallery"
      role="group"
      aria-label="Underwater project gallery"
      onKeyDown={(event) => {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          step(event.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      <div
        className="exhibition"
        data-turn={turn}
        onTouchStart={(event) => { start.current = event.touches[0].clientX; }}
        onTouchEnd={(event) => {
          if (start.current === null) return;
          const dx = event.changedTouches[0].clientX - start.current;
          if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
          start.current = null;
        }}
      >
        {items.map((item, i) => {
          const offset = (i - index + count + Math.floor(count / 2)) % count - Math.floor(count / 2);
          return (
            <div className="print-frame" key={item.slug} data-offset={offset} aria-hidden="true">
              <Image src={item.cover} width={1344} height={840} alt="" loading="eager" />
            </div>
          );
        })}
        <button type="button" tabIndex={-1} aria-label="Show previous artwork" onClick={() => step(-1)} />
        <a tabIndex={-1} href={"#" + project.slug} aria-label={"Explore " + project.title} />
        <button type="button" tabIndex={-1} aria-label="Show next artwork" onClick={() => step(1)} />
      </div>
      <div className="gallery-controls">
        <button type="button" aria-label="Previous exhibit" onClick={() => step(-1)}>
          <Arrow direction="back" />
        </button>
        <a href={"#" + project.slug} aria-live="polite" aria-atomic="true">
          <span className="small">0{index + 1} / 0{count}</span>
          {project.title} <Arrow direction="down" />
        </a>
        <button type="button" aria-label="Next exhibit" onClick={() => step(1)}>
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
