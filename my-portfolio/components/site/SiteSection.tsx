"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

import Image from "next/image";

const d = (v: string) => ({ "--d": v }) as CSSProperties;

export default function SiteSection() {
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
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="about-site"
      className={`relative w-full overflow-hidden bg-[#f3f4f4] min-h-dvh ${
        inView ? "in" : ""
      }`}
      aria-label="About this site"
    >
      <Image
        src="/mandala.png"
        alt=""
        width={284}
        height={472}
        priority={false}
        aria-hidden="true"
        className="mandala-reveal pointer-events-none absolute bottom-0 right-0 h-[92vw] w-auto origin-[100%_50%] translate-y-1/2 rotate-45 select-none md:top-0 md:bottom-auto md:h-full md:translate-y-0 md:rotate-0"
      />

      {/* text */}
      <div className="relative z-10 flex min-h-dvh flex-col justify-center px-[8%] py-24 md:w-[55%]">
        <div className="rv-line flex items-center gap-5" style={d("0s")}>
          <span className="h-px w-10 bg-ink/30" />
          <span className="font-body text-[10px] tracking-[0.35em] text-ink/70">
            ABOUT THIS SITE
          </span>
        </div>
        <h2
          className="rv mt-8 font-thin text-[9.5vw] font-extralight uppercase leading-none tracking-[0.04em] text-ink sm:text-6xl md:text-[4.2vw] lg:text-[4.6vw]"
          style={d("0.15s")}
        >
          Made by hand.
        </h2>
        <p
          className="rv mt-8 max-w-[46ch] font-body text-[18px] font-normal leading-[1.6] text-ink/85 md:text-[15px] md:leading-[1.75]"
          style={d("0.35s")}
        >
          Every part of this portfolio was designed and built from scratch — the
          lettering, the motion, the drawings in the margins and the code
          underneath. Nothing here came from a template.
        </p>
        <p
          className="rv mt-8 max-w-[46ch] font-body text-[12px] leading-[2.2] tracking-[0.18em] text-ink/70 md:mt-10 md:text-[10px] md:tracking-[0.25em]"
          style={d("0.5s")}
        >
          <span className="mr-3 border-b border-ink/50 pb-1 text-ink/60">
            WORKS IN
          </span>
          REACT · NEXT.JS · GSAP · FRAMER MOTION · NODE · EXPRESS · MONGODB ·
          POSTGRESQL · SQL · JAVA · PYTHON
        </p>
      </div>
    </section>
  );
}
