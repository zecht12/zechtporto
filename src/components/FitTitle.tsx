"use client";

import { useEffect, useRef } from "react";

/** Sizes one line of text to fill its parent, so any title in content.ts fits. */
export function FitTitle({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const box = el?.parentElement;
    if (!el || !box) return;
    const fit = () => {
      if (!box.clientWidth) return;
      el.style.fontSize = "200px";
      const size = (200 * box.clientWidth) / el.offsetWidth;
      el.style.fontSize = `${Math.min(size, window.innerHeight * 0.27)}px`;
    };
    fit();
    document.fonts.ready.then(fit);
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    return () => observer.disconnect();
  }, [text]);

  return (
    <span
      ref={ref}
      className="font-display inline-block text-[18vw] leading-[0.9] font-black whitespace-nowrap uppercase"
    >
      {text}
    </span>
  );
}
