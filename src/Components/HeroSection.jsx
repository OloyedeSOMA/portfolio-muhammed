import { Element, Link } from "react-scroll";
import { ArrowDownRight, Linkedin } from "lucide-react";
import portfolio from "../assets/portfolio_img.png";

const HeroSection = () => {
  return (
    <Element name="hero" className="relative overflow-hidden">
      {/* background: circuit grid + glow */}
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-60 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_20%,black_10%,transparent_75%)]" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[560px] h-[560px] rounded-full bg-signal/20 blur-[120px]" />
      <div className="absolute top-40 right-0 w-72 h-72 rounded-full bg-copper/10 blur-[100px]" />

      <div className="relative w-full max-w-[100%] md:max-w-6xl mx-auto px-5 md:px-8 pt-36 pb-24 md:pt-44 md:pb-32 grid md:grid-cols-[1.2fr,0.8fr] gap-14 items-center">
        <div className="animate-fadeUp min-w-0">
          <div className="inline-flex items-center gap-2 rounded-full border border-ink-600 bg-ink-800/60 px-3 py-1 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulseDot" />
            <span className="font-mono text-[11px] tracking-wider text-mist-muted">
              OPEN TO FRONTEND ROLES &amp; FREELANCE
            </span>
          </div>

          <p className="eyebrow mb-3">Frontend Software Engineer</p>

          <h1 className="font-display font-semibold text-4xl sm:text-5xl lg:text-[3.6rem] leading-[1.05] text-mist">
            Oloyede Muhammed
            <span className="text-signal">.</span>
            <br />
            Akinwande
          </h1>

          <p className="mt-6 text-mist-muted text-base md:text-lg max-w-[100%] leading-relaxed">
            React • Next.js • TypeScript • Automation. A fast, self-directed
            learner shipping production-ready frontend work — with backend
            and automation experience in PHP, MySQL, and Firebase — for
            remote, collaborative teams.
          </p>

          <div className="mt-9 flex items-stretch gap-2 sm:gap-4">
            <Link
              to="projects"
              smooth
              duration={500}
              offset={-70}
              className="cursor-pointer group flex-1 basis-0 min-w-0 inline-flex items-center justify-center gap-2 bg-signal text-white font-medium text-sm sm:text-base px-3 sm:px-6 py-3 rounded-lg hover:bg-signal-soft transition-colors shadow-glow whitespace-nowrap"
            >
              <span className="truncate">View Projects</span>
              <ArrowDownRight
                size={18}
                className="shrink-0 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform"
              />
            </Link>
            <a
              href="https://www.linkedin.com/in/muhammed-oloyede"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 basis-0 min-w-0 inline-flex items-center justify-center gap-2 border border-ink-600 hover:border-signal/60 text-mist text-sm sm:text-base px-3 sm:px-6 py-3 rounded-lg transition-colors whitespace-nowrap"
            >
              <Linkedin size={18} className="shrink-0 text-signal" />
              <span className="truncate">LinkedIn</span>
            </a>
          </div>

          <div className="mt-14 flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-x-6 font-mono text-xs text-mist-faint min-w-0">
            <span>REACT</span>
            <span className="w-6 h-px bg-ink-600 hidden sm:block" />
            <span>NEXT.JS</span>
            <span className="w-6 h-px bg-ink-600 hidden sm:block" />
            <span>TYPESCRIPT</span>
          </div>
        </div>

        <div className="relative mx-auto animate-fadeUp" style={{ animationDelay: "150ms" }}>
          <div className="absolute -inset-3 rounded-[2rem] border border-signal/25" />
          <div className="absolute -top-3 -left-3 w-8 h-8 border-t-2 border-l-2 border-copper/70 rounded-tl-xl" />
          <div className="absolute -bottom-3 -right-3 w-8 h-8 border-b-2 border-r-2 border-copper/70 rounded-br-xl" />
          <div className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-[1.75rem] overflow-hidden border border-ink-600">
            <img
              src={portfolio}
              alt="Oloyede Muhammed Akinwande"
              className="w-full h-full object-cover grayscale-[15%] contrast-[1.05]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </Element>
  );
};

export default HeroSection;
