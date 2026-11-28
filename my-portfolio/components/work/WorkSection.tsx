"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";

const d = (v: string) => ({ "--d": v }) as CSSProperties;

const STROKE = "rgba(240,236,230,0.55)";

function CarArt() {
  return (
    <svg viewBox="0 0 200 90" fill="none" stroke="rgba(26,26,26,0.6)" strokeWidth="1.4" className="w-[72%]">
      <path d="M18 62 C30 62 34 58 44 52 C58 43 74 38 96 36 C118 34 140 38 156 46 C168 52 178 56 186 58" />
      <path d="M44 52 C52 48 62 45 74 43 L84 30 C88 26 96 24 106 24 C120 24 134 30 146 40" />
      <circle cx="62" cy="64" r="11" />
      <circle cx="62" cy="64" r="5" />
      <circle cx="146" cy="64" r="11" />
      <circle cx="146" cy="64" r="5" />
      <path d="M6 52 H22 M2 44 H16 M8 36 H20" strokeLinecap="round" />
      <path d="M96 36 L102 26 M118 34 L124 26" />
    </svg>
  );
}

function WebArt() {
  return (
    <svg viewBox="0 0 200 160" fill="none" stroke={STROKE} strokeWidth="1.2" className="w-[80%]">
      <path d="M100 10 V150 M100 10 L20 150 M100 10 L60 150 M100 10 L140 150 M100 10 L180 150 M100 10 L20 60 M100 10 L180 60" />
      <path d="M100 34 C82 40 66 48 54 58 M100 34 C118 40 134 48 146 58 M100 34 C92 44 88 52 86 62 M100 34 C108 44 112 52 114 62" />
      <path d="M100 62 C76 70 56 82 42 96 M100 62 C124 70 144 82 158 96 M100 62 C88 76 82 90 80 104 M100 62 C112 76 118 90 120 104" />
      <path d="M100 96 C70 108 48 124 36 140 M100 96 C130 108 152 124 164 140 M100 96 C84 114 78 132 78 148 M100 96 C116 114 122 132 122 148" />
    </svg>
  );
}

function ChartArt() {
  return (
    <svg viewBox="0 0 200 140" fill="none" stroke={STROKE} strokeWidth="1.4" className="w-[70%]">
      <path d="M30 20 V116 H176" />
      <path d="M30 116 L74 72 L108 90 L176 34" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="74" cy="72" r="3.5" />
      <circle cx="108" cy="90" r="3.5" />
      <circle cx="176" cy="34" r="3.5" />
      <path d="M160 34 h16 v16" />
      <path d="M30 60 h10 M30 90 h10 M74 116 v10 M120 116 v10" opacity="0.6" />
    </svg>
  );
}

function CupArt() {
  return (
    <svg viewBox="0 0 200 150" fill="none" stroke={STROKE} strokeWidth="1.4" className="w-[60%]">
      <path d="M60 50 H140 L132 118 C130 126 124 130 116 130 H84 C76 130 70 126 68 118 Z" />
      <path d="M140 58 C158 58 166 68 162 80 C158 92 148 96 136 94" />
      <path d="M78 34 C82 26 88 26 92 18 M104 34 C108 26 114 26 118 18" strokeLinecap="round" />
      <path d="M52 142 H148" strokeLinecap="round" />
      <path d="M76 78 H124" opacity="0.5" />
    </svg>
  );
}

function LampArt() {
  return (
    <svg viewBox="0 0 200 150" fill="none" stroke={STROKE} strokeWidth="1.4" className="w-[60%]">
      <path d="M100 8 V34" />
      <path d="M66 96 L84 34 H116 L134 96 Z" strokeLinejoin="round" />
      <path d="M66 96 H134" />
      <path d="M100 96 V108" />
      <circle cx="100" cy="114" r="5" />
      <path d="M86 122 L80 134 M100 126 V140 M114 122 L120 134" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

const PROJECTS = [
  {
    tag: "FRONT-END",
    title: "AUTOMOTIVE",
    desc: "A performance car microsite built as a motion study.",
    bg: "#e7e0db",
    ink: true,
    art: <CarArt />,
    href: "#",
  },
  {
    tag: "COMING SOON",
    title: "SPIDER-MAN",
    desc: "A fan experience built around SVG line work and swing physics.",
    bg: "#171517",
    art: <WebArt />,
    img: "/spiderman.png",
    href: "#",
  },
  {
    tag: "FULL-STACK",
    title: "CRM PLATFORM",
    desc: "A full-stack customer system — interface, API and data.",
    bg: "#231720",
    art: <ChartArt />,
    href: "#",
  },
  {
    tag: "IN PROGRESS",
    title: "CAFÉ",
    desc: "A neighbourhood café site — front-end now, back-end next.",
    bg: "#1d1712",
    art: <CupArt />,
    img: "/cafe.png",
    href: "#",
  },
  {
    tag: "FULL-STACK",
    title: "LUMORA",
    desc: "An online store for handcrafted lamps, built end to end.",
    bg: "#22161f",
    art: <LampArt />,
    img: "/lamp.png",
    href: "#",
  },
];

export default function WorkSection() {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="work"
      className={`relative w-full overflow-hidden bg-[#1e1d1b] px-[5%] py-16 md:flex min-h-dvh md:items-center md:py-14 ${
        inView ? "in" : ""
      }`}
      aria-label="Selected work"
    >
      <div className="flex w-full flex-col gap-10 md:flex-row md:items-center md:gap-8">
        {/* cards */}
        <div className="order-2 grid flex-1 grid-cols-2 gap-3 md:order-1 md:flex md:h-[58vh] md:flex-row md:gap-4">
          {PROJECTS.map((p, i) => (
            <a
              key={p.title}
              href={p.href}
              onClick={(e) => {
                if (p.href === "#") e.preventDefault();
              }}
              className="rv group relative flex h-[58dvh] flex-col justify-between overflow-hidden p-4 transition-transform duration-700 ease-out hover:-translate-y-1 sm:h-[50dvh] md:h-auto md:flex-1 md:p-4 lg:p-5"
              style={{ ...d(`${0.05 + i * 0.13}s`), background: p.bg }}
            >
              {p.img && (
                <>
                  <Image
                    src={p.img}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 20vw, 50vw"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/55" />
                </>
              )}
              <div className="relative z-10 flex items-start justify-between">
                <span
                  className={`text-[9px] tracking-[0.3em] ${
                    p.ink ? "text-ink/50" : p.img ? "font-medium text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.9)]" : "text-white/45"
                  }`}
                >
                  {p.tag}
                </span>
                <span
                  className={`text-[9px] tracking-[0.2em] ${
                    p.ink ? "text-ink/50" : p.img ? "font-medium text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.9)]" : "text-white/45"
                  }`}
                >
                  /{String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="relative z-10 flex flex-1 items-center justify-center">
                {!p.img && p.art}
              </div>

              <div className="relative z-10">
                <p
                  className={`font-display text-[1.05rem] font-light tracking-wide underline underline-offset-4 decoration-1 lg:text-xl ${
                    p.ink ? "text-ink" : "text-[#efece7]"
                  }`}
                >
                  /{p.title}
                </p>
                <p
                  className={`mt-2.5 line-clamp-3 max-w-[95%] text-[8px] leading-relaxed tracking-[0.14em] ${
                    p.ink ? "text-ink/55" : "text-white/50"
                  }`}
                >
                  {p.desc.toUpperCase()}
                </p>
                <span
                  className={`mt-4 inline-flex items-center gap-2 text-[10px] tracking-[0.35em] opacity-100 transition-all duration-300 md:opacity-0 md:group-hover:opacity-100 ${
                    p.ink ? "text-ink" : "text-[#efece7]"
                  }`}
                >
                  VISIT <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* text column */}
        <div className="order-1 flex w-full flex-col justify-center md:order-2 md:w-[30%] lg:w-[26%]">
          <div className="rv-line flex items-center gap-5" style={d("0s")}>
            <span className="h-px w-10 bg-[#8d8375]" />
            <span className="text-[10px] tracking-[0.35em] text-[#a89a83]">
              SELECTED WORK
            </span>
          </div>
          <h2
            className="rv mt-8 font-display text-[11vw] font-light uppercase leading-[0.95] tracking-[0.02em] text-[#f0ede8] sm:text-5xl md:text-[2.7vw] lg:text-[3vw]"
            style={d("0.15s")}
          >
            This is the
            <br />
            work.
          </h2>
          <p
            className="rv mt-9 max-w-[36ch] text-[11px] leading-loose tracking-[0.16em] text-[#b8b2a8]"
            style={d("0.35s")}
          >
            FIVE BUILDS, EACH ONE MADE END TO END — THE INTERFACE, THE MOTION AND
            THE CODE UNDERNEATH IT, FROM FRONT-END STUDIES TO FULL-STACK
            PRODUCTS.
          </p>
          <p
            className="rv mt-7 max-w-[36ch] text-[11px] leading-loose tracking-[0.16em] text-[#b8b2a8]"
            style={d("0.45s")}
          >
            OPEN ONE AND ITS DRAWING IS MADE ON THE SPOT, LINE BY LINE.
          </p>
          <p
            className="rv mt-9 text-[11px] tracking-[0.3em] text-[#b8b2a8]"
            style={d("0.55s")}
          >
            (05)
          </p>
        </div>
      </div>
    </section>
  );
}
