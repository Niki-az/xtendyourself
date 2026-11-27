import type { ReactNode } from "react";

// Smooth arch/dome shape (like the top of a doorway arch).
const ARCH_PATH = "M0,0 L1280,0 L1280,15 C960,70 320,70 0,15 Z";
// Gentle rolling wave shape.
const WAVE_PATH =
  "M0,25 C106,55 213,5 320,25 C426,45 533,5 640,25 C746,45 853,5 960,25 C1066,45 1173,5 1280,25 L1280,100 L0,100 Z";

function EdgeShape({
  path,
  color,
  edge,
}: {
  path: string;
  color: string;
  edge: "top" | "bottom";
}) {
  return (
    <svg
      className={`pointer-events-none absolute inset-x-0 h-12 w-full ${edge === "top" ? "top-0" : "bottom-0"}`}
      viewBox="0 0 1280 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d={path} fill={color} />
    </svg>
  );
}

export default function PatternDivider({
  topColor = "#006b69",
  bottomColor = "#ffffff",
  height = 110,
  className = "",
  children,
}: {
  topColor?: string;
  bottomColor?: string;
  height?: number | string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div
      className={`relative w-full bg-repeat ${className}`}
      style={{ height, backgroundImage: "url(/images/pattern.png)" }}
    >
      <EdgeShape path={ARCH_PATH} color={topColor} edge="top" />
      {children}
      <EdgeShape path={WAVE_PATH} color={bottomColor} edge="bottom" />
    </div>
  );
}
