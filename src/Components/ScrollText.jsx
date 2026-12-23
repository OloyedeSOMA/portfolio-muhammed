import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../hooks/motion";

// Words start dim and light up one after another as the paragraph scrolls
// through the middle of the screen. Without motion, all words stay lit.
export default function ScrollText({ text, className = "" }) {
  const root = useRef(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;

    const spans = [...el.querySelectorAll("[data-word]")];
    const total = spans.length;
    const spread = 6;
    let raf = 0;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const r = el.getBoundingClientRect();
      const start = vh * 0.85;
      const end = vh * 0.4;
      const p = Math.min(1, Math.max(0, (start - r.top) / (start - end + r.height)));
      spans.forEach((span, i) => {
        const w = Math.min(1, Math.max(0, (p * (total + spread) - i) / spread));
        span.style.opacity = String(0.22 + 0.78 * w);
      });
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <p ref={root} className={className}>
      {words.map((word, i) => (
        <span key={i} data-word>
          {word}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
