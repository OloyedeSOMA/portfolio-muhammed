import { Link } from "react-scroll";
import { Linkedin, Github, ArrowUp } from "lucide-react";

const NAV_ITEMS = [
  { to: "about", label: "About" },
  { to: "experience", label: "Experience" },
  { to: "education", label: "Education" },
  { to: "stacks", label: "Tech Stack" },
  { to: "projects", label: "Projects" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-ink-600/60 bg-ink-950 pt-14 pb-6">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row justify-between gap-10 md:gap-6">
          <div>
            <p className="font-mono text-sm text-mist flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-signal" />
              oloyede<span className="text-signal">.</span>dev
            </p>
            <p className="text-mist-muted text-sm mt-3 max-w-xs leading-relaxed">
              Frontend Software Engineer building responsive, production-ready
              interfaces with React, Next.js, and TypeScript.
            </p>
            <div className="flex items-center gap-4 mt-5">
              <a
                href="https://www.linkedin.com/in/muhammed-oloyede"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-mist-muted hover:text-signal transition-colors"
              >
                <Linkedin size={17} />
                LinkedIn
              </a>
              <a
                href="https://github.com/OloyedeSOMA"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-mist-muted hover:text-signal transition-colors"
              >
                <Github size={17} />
                GitHub
              </a>
            </div>
          </div>

          <div className="flex gap-16">
            <div>
              <p className="eyebrow mb-4">Navigate</p>
              <nav className="flex flex-col gap-2.5">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    smooth
                    duration={500}
                    offset={-70}
                    className="cursor-pointer text-sm text-mist-muted hover:text-signal transition-colors w-fit"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div>
              <p className="eyebrow mb-4">Back to top</p>
              <Link
                to="hero"
                smooth
                duration={500}
                className="cursor-pointer inline-flex items-center justify-center w-11 h-11 rounded-xl border border-ink-600 hover:border-signal/50 text-mist-muted hover:text-signal transition-colors"
              >
                <ArrowUp size={18} />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-ink-600/60 flex flex-col sm:flex-row justify-between gap-2 text-xs text-mist-faint font-mono">
          <span>© 2026 Oloyede Muhammed Akinwande. All rights reserved.</span>
          <span>Built with React &amp; Tailwind CSS</span>
        </div>
      </div>
    </footer>
  );
}
