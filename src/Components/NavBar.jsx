import { useEffect, useRef, useState } from "react";

const links = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function NavBar() {
  const [hidden, setHidden] = useState(false);
  const progress = useRef(null);

  // Slides away while reading down the page, returns on the way up.
  // The thin bar along its bottom edge shows how far through the page you are.
  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;

    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) {
        progress.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      }
      if (y > 120 && y > last + 4) setHidden(true);
      else if (y < last - 4 || y <= 120) setHidden(false);
      last = y;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-paper transition-transform duration-300 focus-within:translate-y-0 ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="wrap flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 py-4">
        <a href="#top" className="font-display text-xl font-bold tracking-tight">
          Oloyede Muhammed
        </a>
        <nav aria-label="Primary" className="flex flex-wrap gap-x-6 gap-y-1 font-medium">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="link">
              {l.label}
            </a>
          ))}
        </nav>
      </div>
      <div
        ref={progress}
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-signal"
      />
    </header>
  );
}
