import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../hooks/motion";

const REST = 500; // weight at rest
const NEAR = 800; // weight directly under the pointer
const RADIUS = 240; // px of influence around the pointer

// The name is set one letter at a time. Letters under or near the pointer
// grow heavier and slightly narrower (so the word keeps about the same width).
export default function ReactiveName({ lines }) {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (prefersReducedMotion()) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const letters = [...el.querySelectorAll("[data-letter]")];
    const influence = letters.map(() => 0);
    let pointer = null;
    let raf = 0;

    const frame = () => {
      raf = 0;
      let moving = false;
      const onScreen = el.getBoundingClientRect().bottom > 0;

      letters.forEach((letter, i) => {
        let target = 0;
        if (pointer && onScreen) {
          const r = letter.getBoundingClientRect();
          const d = Math.hypot(
            pointer.x - (r.left + r.width / 2),
            pointer.y - (r.top + r.height / 2)
          );
          const t = Math.max(0, 1 - d / RADIUS);
          target = t * t * (3 - 2 * t);
        }
        influence[i] += (target - influence[i]) * 0.18;
        if (Math.abs(target - influence[i]) > 0.002) moving = true;
        else influence[i] = target;

        const wght = Math.round(REST + (NEAR - REST) * influence[i]);
        const wdth = Math.round(100 - 22 * influence[i]);
        letter.style.fontVariationSettings = `"wght" ${wght}, "wdth" ${wdth}`;
      });

      if (moving) raf = requestAnimationFrame(frame);
    };

    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onMove = (e) => {
      pointer = { x: e.clientX, y: e.clientY };
      kick();
    };
    const onLeave = () => {
      pointer = null;
      kick();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  let index = 0;
  return (
    <h1
      ref={root}
      aria-label={lines.join(" ")}
      className="font-display text-[clamp(2.5rem,14vw,5.5rem)] md:text-[clamp(3.75rem,9vw,8.25rem)] font-bold leading-[0.92] tracking-[-0.03em]"
    >
      {lines.map((line) => (
        <span
          key={line}
          aria-hidden="true"
          className="block overflow-hidden whitespace-nowrap pb-[0.1em] pt-[0.04em]"
        >
          {[...line].map((char) => {
            const i = index++;
            return (
              <span
                key={i}
                data-letter
                className="name-letter"
                style={{
                  "--i": i,
                  fontVariationSettings: `"wght" ${REST}, "wdth" 100`,
                }}
              >
                {char}
              </span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}
