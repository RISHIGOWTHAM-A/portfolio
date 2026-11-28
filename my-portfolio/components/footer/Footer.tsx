"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

const d = (v: string) => ({ "--d": v }) as CSSProperties;

const TEXT = "THANK YOU";

const LINKS = [
  { label: "LINKEDIN", href: "https://linkedin.com/in/rishigowtham" },
  { label: "GITHUB", href: "https://github.com/RISHIGOWTHAM-A" },
  { label: "EMAIL", href: "mailto:arishigowtham@gmail.com" },
];

function Figure() {
  const p = (delay: number) => ({ pathLength: 1, className: "fdraw", style: d(`${delay}s`) });
  return (
    <svg
      viewBox="0 0 110 130"
      fill="none"
      stroke="#fff"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-full w-full"
      aria-hidden="true"
    >
      <path d="M2 122 H108" {...p(0.2)} />
      <circle cx="40" cy="42" r="12" {...p(0.7)} />
      <path d="M38 55 L34 88 L36 120" {...p(1.0)} />
      <path d="M38 88 L48 120" {...p(1.25)} />
      <path d="M38 62 L26 84 L32 88" {...p(1.5)} />
      <path d="M40 62 L56 66 L66 54" {...p(1.7)} />
      <path d="M60 46 H76 L74 64 H62 Z" {...p(1.95)} />
      <path d="M64 38 C60 34 68 30 64 26 M72 38 C68 34 76 30 72 26" strokeWidth="1.6" stroke="#cdb7c8" {...p(2.3)} />
    </svg>
  );
}

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <footer
      ref={ref}
      id="contact"
      className={`relative flex min-h-[78dvh] w-full flex-col overflow-hidden bg-[#612f55] px-[3%] text-white ${
        inView ? "in" : ""
      }`}
    >
      <div className="relative flex flex-1 flex-col items-center justify-center py-14 md:flex-row md:py-16">
        <div className="order-2 ml-[2%] mt-8 h-24 w-24 self-start sm:h-28 sm:w-28 md:absolute md:bottom-[18%] md:left-[3%] md:mt-0 md:h-40 md:w-40">
          <Figure />
        </div>

        <div className="order-1 flex flex-col items-center md:pl-[8%]">
          <h2
            className="text-center font-thin text-[15vw] font-extralight leading-[1.05] tracking-[0.28em] sm:text-7xl md:text-[7.6vw]"
            aria-label="Thank you"
          >
            {TEXT.split("").map((ch, i) =>
              ch === " " ? (
                <span key={i} aria-hidden="true" className="block w-full md:inline-block md:w-[0.4em]" />
              ) : (
                <span key={i} aria-hidden="true" className="lt">
                  <span style={d(`${0.15 + i * 0.07}s`)}>{ch}</span>
                </span>
              )
            )}
          </h2>
          <span
            className="rv-line mt-6 block h-px w-[36%] bg-white md:mt-8"
            style={{ ...d("1s"), transformOrigin: "center" }}
          />
        </div>
      </div>

      <div className="rv border-t border-white/20 py-6 md:py-7" style={d("1.1s")}>
        <div className="flex items-center justify-between gap-3 text-[9px] tracking-[0.2em] sm:text-[10px]">
          <span>© 2026 RISHIGOWTHAM A</span>
          <nav className="flex gap-4 md:gap-9">
            {LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="opacity-90 transition-opacity duration-300 hover:opacity-60"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
