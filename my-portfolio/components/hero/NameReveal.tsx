type Phase = "intro" | "reveal" | "done";

export default function NameReveal({ phase }: { phase: Phase }) {
  const nameVisible = phase !== "intro";
  const subVisible = phase === "done";

  return (
    <div className="flex select-none flex-col">
      <h1
        className={`font-script leading-none text-[#111] transition-[opacity,transform] duration-1200 ease-out text-[clamp(3.5rem,12.5vw,12rem)] ${
          nameVisible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
        }`}
        style={{ WebkitTextStroke: "0.014em #111" }}
      >
        Rishigowtham A
      </h1>
      <p
        className={`mt-6 self-end pr-[0.35em] font-display text-[clamp(0.8rem,1.6vw,1.2rem)] font-normal uppercase tracking-[0.55em] text-[#2e2e2e] transition-all duration-1000 md:mt-8 ${
          subVisible ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
        }`}
      >
        Portfolio
      </p>
    </div>
  );
}
