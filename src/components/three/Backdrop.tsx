"use client";
import dynamic from "next/dynamic";
import { Component, useEffect, useState, type ReactNode } from "react";
import type { Quality } from "@/lib/scene";
const Scene = dynamic(() => import("./Scene"), { ssr: false });
class SafeCanvas extends Component<{ children: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
export default function Backdrop({ covers }: { covers: string[] }) {
  const [quality, setQuality] = useState<Quality | null>(null);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const configure = () => {
      const override = new URLSearchParams(location.search).get("quality");
      if (
        media.matches ||
        override === "fallback" ||
        !window.WebGL2RenderingContext
      )
        return setQuality(null);
      const probe = document.createElement("canvas").getContext("webgl2");
      if (!probe) return setQuality(null);
      probe.getExtension("WEBGL_lose_context")?.loseContext();
      const cores = navigator.hardwareConcurrency;
      setQuality(
        override === "high" || override === "medium" || override === "low"
          ? override
          : cores <= 2
            ? "low"
            : innerWidth < 900 || cores < 6
              ? "medium"
              : "high",
      );
    };
    // Keep context creation and shader compilation out of the return animation.
    if (document.documentElement.classList.contains("travelling")) {
      document.addEventListener("passageend", configure, { once: true });
    } else {
      configure();
    }
    media.addEventListener("change", configure);
    return () => {
      document.removeEventListener("passageend", configure);
      media.removeEventListener("change", configure);
    };
  }, []);
  return (
    <div className="ocean" aria-hidden="true">
      <div className="still" />
      {quality && (
        <SafeCanvas>
          <Scene quality={quality} covers={covers} />
        </SafeCanvas>
      )}
    </div>
  );
}
