import type { ReactNode } from "react";
export function Arrow({
  direction = "up",
}: {
  direction?: "up" | "down" | "right" | "back" | "top";
}) {
  return (
    <svg
      aria-hidden="true"
      className={"arrow " + direction}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M4 20 20 4M4 4h16v16" />
    </svg>
  );
}
export function Mark() {
  return (
    <svg
      className="monogram"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 72 48"
    >
      <path
        fill="#00f5ff"
        d="M9 5h35l-4 9H29L18 43H7l11-29H5zM46 5h10L45 34h7L63 5h9L59 39l-7 4H32z"
      />
    </svg>
  );
}
export function External({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={"textlink " + className}
    >
      {children}
      <Arrow />
      <span className="sr-only"> (opens in new tab)</span>
    </a>
  );
}
export function Label({ children }: { children: ReactNode }) {
  return (
    <span className="label flex items-center">
      <span className="slashes" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      {children}
    </span>
  );
}
