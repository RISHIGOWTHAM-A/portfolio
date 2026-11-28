"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import NameReveal from "./NameReveal";
import SkateboardCharacter from "./SkateboardCharacter";
import AboutLink from "./AboutLink";

const RockScene = dynamic(() => import("./RockScene"), { ssr: false });

type Phase = "intro" | "reveal" | "done";

export default function Hero() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReduced(true);
      setPhase("done");
    }
  }, []);

  return (
    <section
      className="relative h-dvh w-full overflow-hidden bg-paper text-ink"
      aria-label="Intro"
    >
      {!reduced && (
        <RockScene
          onNameSettled={() => setPhase("reveal")}
          onFinished={() => setPhase("done")}
        />
      )}

      {/* Centered name + PORTFOLIO */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="relative">
          <NameReveal phase={phase} />

          {/* Skateboard line-art character — slides in below the "R" */}
          <div
            aria-hidden="true"
            className={`absolute bottom-[-27vh] left-[-9%] transition-opacity duration-700 motion-reduce:animate-none ${
              phase !== "intro" ? "animate-skate-enter opacity-100" : "opacity-0"
            }`}
          >
            <SkateboardCharacter active={phase !== "intro"} />
          </div>
        </div>
      </div>

      <AboutLink visible={phase === "done"} />
    </section>
  );
}
