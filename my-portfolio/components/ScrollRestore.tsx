"use client";

import { useLayoutEffect } from "react";

const KEY = "portfolio:scrollY";

export default function ScrollRestore() {
  useLayoutEffect(() => {
    history.scrollRestoration = "manual";
    const saved = Number(sessionStorage.getItem(KEY));
    const target = Number.isFinite(saved) && saved > 0 ? saved : null;
    const go = () => {
      if (target != null) window.scrollTo({ top: target, behavior: "instant" });
      else if (location.hash) document.querySelector(location.hash)?.scrollIntoView({ behavior: "instant" });
    };
    go();
    window.addEventListener("load", go, { once: true });

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => sessionStorage.setItem(KEY, String(Math.round(window.scrollY))));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("load", go);
      cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
