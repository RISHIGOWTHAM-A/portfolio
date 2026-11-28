export default function AboutLink({ visible }: { visible: boolean }) {
  return (
    <a
      href="#about"
      className={`group absolute bottom-[8%] right-[7%] flex items-baseline gap-2.5 font-display text-xs font-normal uppercase tracking-[0.45em] text-[#2a2a2a] transition-opacity duration-1000 md:bottom-[10%] md:right-[9%] md:text-sm ${
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <span className="transition-transform duration-300 group-hover:translate-y-0.5">
        About Me
      </span>
      <span
        aria-hidden="true"
        className="inline-block transition-transform duration-300 group-hover:translate-y-1"
      >
        ↓
      </span>
    </a>
  );
}
