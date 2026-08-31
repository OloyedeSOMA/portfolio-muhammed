import { useEffect, useState } from "react";
import { Link } from "react-scroll";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { to: "about", label: "About" },
  { to: "experience", label: "Experience" },
  { to: "education", label: "Education" },
  { to: "stacks", label: "Stack" },
  { to: "projects", label: "Projects" },
];

const NavBar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-ink-950/85 backdrop-blur-md border-b border-ink-600/60"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 md:px-8 flex items-center justify-between h-16">
        <Link
          to="hero"
          smooth
          duration={500}
          className="font-mono text-sm text-mist tracking-wide cursor-pointer flex items-center gap-2"
        >
          <span className="w-2 h-2 rounded-full bg-signal animate-pulseDot" />
          oloyede<span className="text-signal">.</span>dev
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item, idx) => (
            <Link
              key={item.to}
              to={item.to}
              smooth
              duration={500}
              spy
              offset={-80}
              activeClass="text-mist"
              className="font-mono text-xs tracking-wider text-mist-muted hover:text-signal transition-colors cursor-pointer"
            >
              <span className="text-signal/70 mr-1">0{idx + 1}</span>
              {item.label}
            </Link>
          ))}
          <Link
            to="projects"
            smooth
            duration={500}
            className="cursor-pointer font-mono text-xs tracking-wider px-4 py-2 rounded-md border border-signal/40 text-signal hover:bg-signal/10 transition-colors"
          >
            Let's talk
          </Link>
        </nav>

        <button
          className="md:hidden text-mist"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-ink-950/97 backdrop-blur-md border-b border-ink-600 px-5 pb-6 pt-2">
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map((item, idx) => (
              <Link
                key={item.to}
                to={item.to}
                smooth
                duration={500}
                spy
                offset={-70}
                onClick={() => setOpen(false)}
                className="cursor-pointer font-mono text-sm text-mist-muted hover:text-signal py-3 border-b border-ink-600/60"
              >
                <span className="text-signal/70 mr-2">0{idx + 1}</span>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default NavBar;
