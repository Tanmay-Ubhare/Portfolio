"use client";

import { useId, useState } from "react";

const invoice = [
  ["Invoice", "INV-028"],
  ["Issued", "12 Sep 2025"],
  ["Total", "₹8,640"],
];

function Invoice() {
  const [field, select] = useState(2);
  return (
    <div className="invoice">
      <div className="paper">
        {invoice.map(([label, value], i) => (
          <div key={label} data-highlight={field === i}>
            <span>{label}</span> <strong>{value}</strong>
          </div>
        ))}
      </div>
      <div>
        <p>Trace a sample field</p>
        <div className="choices">
          {invoice.map(([label], i) => (
            <button key={label} aria-pressed={field === i} onClick={() => select(i)}>
              {label}
            </button>
          ))}
        </div>
        <output key={field}>OCR → {invoice[field][1]}</output>
      </div>
    </div>
  );
}

function Stream() {
  const [replay, setReplay] = useState(0);
  const reply = "Water absorbs red light faster than blue light.";
  return (
    <div className="sample-line">
      <div>
        <p>Why does the sea look blue?</p>
        <output className="reply" key={replay}>
          {reply.split(" ").map((word, index) => (
            <span key={index} style={{ animationDelay: index * 135 + "ms" }}>{word} </span>
          ))}
        </output>
      </div>
      <button onClick={() => setReplay(replay + 1)}>Replay sample</button>
    </div>
  );
}

function Ring() {
  const gold = useId();
  const [white, setWhite] = useState(false);
  return (
    <div className="sample-line">
      <div>
        <p>Try a background on a sample illustration</p>
        <div className="choices">
          <button aria-pressed={!white} onClick={() => setWhite(false)}>Transparent</button>
          <button aria-pressed={white} onClick={() => setWhite(true)}>White</button>
        </div>
      </div>
      <svg className={white ? "ring white" : "ring"} viewBox="0 0 100 80" role="img" aria-label="Illustration of a gold ring with a teal gemstone">
        <defs>
          <linearGradient id={gold}>
            <stop stopColor="#875521" /><stop offset=".38" stopColor="#ffdc88" />
            <stop offset=".76" stopColor="#ba7924" /><stop offset="1" stopColor="#f6d686" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="46" r="23" fill="none" stroke={`url(#${gold})`} strokeWidth="6" />
        <path d="M36 16 42 9H58L64 16 50 31Z" fill="#07747d" stroke="#b37a23" strokeWidth="2" />
        <path d="M37 16H63L54 10 47 16 50 29Z" fill="#43e4db" />
      </svg>
    </div>
  );
}

const examples = {
  "advocate-diary": {
    prompt: "Select a sample case to see its next hearing",
    steps: [["Case 014", "14 Apr · 10 am · Court 2"], ["Case 038", "16 Apr · 2 pm · Court 5"]],
  },
  "smart-classroom": {
    prompt: "Planned attendance workflow",
    steps: [["Capture", "Camera frame → Raspberry Pi"], ["Identify", "Face → Registered student"], ["Record", "Attendance → Faculty dashboard"]],
  },
  "innovality-it": {
    prompt: "Explore the redesigned page structure",
    steps: [["Products", "Product list → Card → Product details"], ["Projects", "Project list → Card → Project details"]],
  },
};

export default function Exhibit({ slug }: { slug: string }) {
  const [step, select] = useState(0);
  const example = examples[slug as keyof typeof examples];
  return (
    <div className="workflow">
      {slug === "ar-eliza" && <Invoice />}
      {slug === "ai-chatbot" && <Stream />}
      {slug === "jewellery-ai" && <Ring />}
      {example && (
        <>
          <p>{example.prompt}</p>
          <div className="sample-line">
            <div className="choices">
              {example.steps.map(([label], i) => (
                <button key={label} aria-pressed={step === i} onClick={() => select(i)}>{label}</button>
              ))}
            </div>
            <output key={step}>{example.steps[step][1]}</output>
          </div>
        </>
      )}
    </div>
  );
}
