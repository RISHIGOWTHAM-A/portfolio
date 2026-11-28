import type { CSSProperties } from "react";

export default function SkateboardCharacter({ active }: { active: boolean }) {
  const part = active ? "draw-part" : "";
  const line = active ? "motion-line" : "";
  const glide = active ? "animate-skate" : "";

  return (
    <svg
      viewBox="0 0 185 150"
      fill="none"
      stroke="#2b2b2b"
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`w-[130px] motion-reduce:animate-none md:w-[185px] ${glide}`}
      style={{ animationDelay: "2.8s" }}
    >
      {/* motion lines */}
      <path
        d="M14 66h24"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1}
        className={line}
        style={{ "--d": "1.25s" } as CSSProperties}
      />
      <path
        d="M7 82h26"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1}
        className={line}
        style={{ "--d": "1.35s" } as CSSProperties}
      />
      <path
        d="M17 98h19"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1}
        className={line}
        style={{ "--d": "1.45s" } as CSSProperties}
      />
      {/* skateboard */}
      <path
        d="M52 110 Q56 120 78 123 Q116 129 156 121 Q172 117 171 106"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1}
        className={part}
        style={{ "--d": "0.05s" } as CSSProperties}
      />
      {/* wheels */}
      <circle
        cx="90"
        cy="132"
        r="5.5"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1}
        className={part}
        style={{ "--d": "0.3s" } as CSSProperties}
      />
      <circle
        cx="90"
        cy="132"
        r="1.8"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1}
        className={part}
        style={{ "--d": "0.36s" } as CSSProperties}
      />
      <circle
        cx="150"
        cy="127"
        r="5.5"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1}
        className={part}
        style={{ "--d": "0.42s" } as CSSProperties}
      />
      <circle
        cx="150"
        cy="127"
        r="1.8"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1}
        className={part}
        style={{ "--d": "0.48s" } as CSSProperties}
      />
      {/* rider */}
      <circle
        cx="120"
        cy="24"
        r="8.5"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1}
        className={part}
        style={{ "--d": "0.55s" } as CSSProperties}
      />
      <path
        d="M119 33 Q115 52 108 64"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1}
        className={part}
        style={{ "--d": "0.65s" } as CSSProperties}
      />
      <path
        d="M114 41 Q99 46 89 57"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1}
        className={part}
        style={{ "--d": "0.75s" } as CSSProperties}
      />
      <path
        d="M115 40 Q130 42 144 34"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1}
        className={part}
        style={{ "--d": "0.87s" } as CSSProperties}
      />
      <path
        d="M108 64 Q92 92 76 114"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1}
        className={part}
        style={{ "--d": "0.98s" } as CSSProperties}
      />
      <path
        d="M108 64 Q128 88 148 112"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1}
        className={part}
        style={{ "--d": "1.1s" } as CSSProperties}
      />
    </svg>
  );
}
