"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";

const NAME = "Rishigowtham A";

const d = (v: string) => ({ "--d": v }) as CSSProperties;

export default function AboutSection() {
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
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="about"
      className={`relative min-h-dvh w-full overflow-hidden bg-paper px-[6%] pt-8 text-ink md:px-[5%] md:pt-10 ${
        inView ? "in" : ""
      }`}
      aria-label="About"
    >
      {/* top label row */}
      <div className="flex items-center gap-6 md:gap-8">
        <span
          className="rv font-display text-[10px] font-normal uppercase tracking-[0.45em] text-[#6b6b6b]"
          style={d("0.05s")}
        >
          About
        </span>
        <div className="rv-line h-px flex-1 bg-[#d8d6d1]" style={d("0.15s")} />
        <span
          className="rv font-display text-[10px] font-normal uppercase tracking-[0.45em] text-[#9a7b58]"
          style={d("0.05s")}
        >
          Developer &amp; Automation Developer
        </span>
      </div>

      {/* name heading — letters reveal one by one */}
      <h2
        className="mt-10 font-display font-light uppercase leading-none tracking-[0.12em] text-[#202020] text-[8.2vw] md:mt-14 md:text-[clamp(2.6rem,6.8vw,6.8rem)]"
        aria-label={NAME}
      >
        {NAME.split("").map((ch, i) => (
          <span key={i} aria-hidden="true" className="lt">
            <span style={d(`${0.2 + i * 0.035}s`)}>
              {ch === " " ? "\u00A0" : ch}
            </span>
          </span>
        ))}
      </h2>

      {/* meta line */}
      <p
        className="rv mt-6 font-sans text-[10px] font-light uppercase tracking-[0.3em] text-[#8a8a8a] md:mt-7"
        style={d("0.75s")}
      >
        11/05/2006 / Chennai, India
      </p>
      <div
        className="rv-line mt-5 h-px w-full bg-[#d8d6d1] md:w-[46%]"
        style={d("0.85s")}
      />

      {/* body copy */}
      <div className="mt-6 max-w-full space-y-0 font-sans text-[17px] font-normal leading-[1.6] text-[#202020] md:mt-10 md:max-w-[38%] md:space-y-1.5 md:text-[15.5px] md:font-normal md:leading-loose">
        <p className="rv" style={d("1.0s")}>
          I build digital products and the systems behind them.
        </p>
        <p className="rv" style={d("1.1s")}>
          I build the whole thing: the interface, the motion, and the code
          underneath it.
        </p>
        <p className="rv" style={d("1.2s")}>
          My work defines who I am. Every project here began as something I
          wanted to exist, and I stayed up until it did.
        </p>
        <p className="rv" style={d("1.3s")}>
          I&apos;m pursuing my bachelor&apos;s in Computer Science and Engineering at
          S.A. Engineering College, Chennai, while learning through real projects,
          internships, and hands-on experience.
        </p>
      </div>

      {/* script signature */}
      <p
        className="rv mt-10 font-script text-[#2b2b2b] text-[clamp(1.7rem,3vw,2.5rem)] md:mt-14"
        style={d("1.5s")}
      >
        Built from late nights and loud thoughts.
      </p>

      {/* photo */}
      <div
        className="rv-img relative -mb-6 mt-8 h-[54vh] w-full mix-blend-multiply md:absolute md:-bottom-6 md:right-0 md:mb-0 md:mt-0 md:h-[78%] md:w-[38%]"
        style={d("0.6s")}
      >
        <Image
          src="/profile.1.jpeg"
          alt="Portrait of Rishigowtham A"
          fill
          className="object-contain object-bottom grayscale"
          sizes="(min-width: 768px) 38vw, 100vw"
        />
      </div>
    </section>
  );
}
