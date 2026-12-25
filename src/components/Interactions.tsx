"use client";
import { useLayoutEffect, useRef, useState } from "react";
import Exhibit from "./Exhibit";
import Image from "next/image";
import { directory, profile } from "@/data/profile";
import { Arrow } from "./ui/Elements";

const examples = [
  { slug: "innovality-it", label: "Explore the Innovality IT redesign" },
  { slug: "ai-chatbot", label: "See how AI Chatbot streams replies" },
  { slug: "advocate-diary", label: "Explore case records in Advocate Diary" },
];

type Destination = { slug: string; title: string; cover: string; coverAlt: string; subtitle: string };

export function ProjectGallery({ items }: { items: Destination[] }) {
  // Keep the turn count continuous when crossing the first/last boundary.
  const [turn, setTurn] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const preview = useRef<HTMLDialogElement>(null);
  const artwork = useRef<HTMLButtonElement>(null);
  const start = useRef<number | null>(null);
  const count = items.length;
  const index = ((turn % count) + count) % count;
  const project = items[index];
  const step = (direction: number) => setTurn((value) => value + direction);
  useLayoutEffect(() => {
    const modal = preview.current;
    if (!modal || !expanded) return;
    const from = artwork.current!.getBoundingClientRect();
    modal.showModal();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const image = modal.querySelector("img")!;
    const to = image.getBoundingClientRect();
    image.animate([
      { transformOrigin: "top left", transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width})` },
      { transformOrigin: "top left", transform: "none" },
    ], { duration: 450, easing: "cubic-bezier(.2,.72,.24,1)" });
  }, [expanded]);

  return (
    <>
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
          <button
            ref={artwork}
            type="button"
            className="expand-art"
            aria-label={"Expand " + project.title}
            aria-haspopup="dialog"
            onClick={() => setExpanded(true)}
          >
            <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" aria-hidden="true">
              <path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6" strokeWidth="1.6" />
            </svg>
          </button>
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
      {expanded && (
        <dialog
          className="preview in-view"
          ref={preview}
          aria-labelledby="preview-title"
          data-lenis-prevent=""
          onClose={() => setExpanded(false)}
          onClick={(event) => {
            if (event.target === event.currentTarget) preview.current?.close();
          }}
        >
          <div className="preview-body">
            <div className="preview-bar">
              <span className="small">Exhibit 0{index + 1} / 0{count}</span>
              <button type="button" onClick={() => preview.current?.close()} aria-label="Close exhibit">×</button>
            </div>
            <div className="preview-content">
              <Image className="preview-image" key={project.slug} src={project.cover}
                width={1344} height={840} alt={project.coverAlt} loading="eager" />
              <div className="preview-info">
                <h2 id="preview-title" aria-live="polite">{project.title}</h2>
                <p>{project.subtitle}</p>
                <Exhibit key={project.slug} slug={project.slug} />
              </div>
            </div>
            <div className="preview-bar">
              <div className="preview-steps">
                <button type="button" aria-label="Previous exhibit" onClick={() => step(-1)}><Arrow direction="back" /></button>
                <button type="button" aria-label="Next exhibit" onClick={() => step(1)}><Arrow direction="right" /></button>
              </div>
              <a className="action" data-project={project.slug} data-art={project.cover} href={"/projects/" + project.slug + "/"}>
                View project <Arrow direction="right" />
              </a>
            </div>
          </div>
        </dialog>
      )}
    </>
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
