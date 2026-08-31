import { Element } from "react-scroll";
import Reveal from "./Reveal";

const techStacks = [
  { name: "JavaScript", logo: "https://cdn.simpleicons.org/javascript/F7DF1E" },
  { name: "TypeScript", logo: "https://cdn.simpleicons.org/typescript/3178C6" },
  { name: "React", logo: "https://cdn.simpleicons.org/react/61DAFB" },
  { name: "Next.js", logo: "https://cdn.simpleicons.org/nextdotjs/EEF0F4" },
  { name: "TailwindCSS", logo: "https://cdn.simpleicons.org/tailwindcss/38BDF8" },
  { name: "Redux Toolkit", logo: "https://cdn.simpleicons.org/redux/764ABC" },
  { name: "PHP", logo: "https://cdn.simpleicons.org/php/777BB4" },
  { name: "Firebase", logo: "https://cdn.simpleicons.org/firebase/FFCA28" },
  { name: "MySQL", logo: "https://cdn.simpleicons.org/mysql/4479A1" },
  { name: "WordPress", logo: "https://cdn.simpleicons.org/wordpress/EEF0F4" },
  { name: "Playwright", logo: "https://cdn.simpleicons.org/playwright/45BA4B" },
  { name: "Git", logo: "https://cdn.simpleicons.org/git/F05032" },
  { name: "Figma", logo: "https://cdn.simpleicons.org/figma/F24E1E" },
];

const learning = ["Node.js", "AI-Powered Applications", "Business Automation"];

const TechStackSection = () => {
  return (
    <Element name="stacks" id="stacks" className="relative py-24 md:py-28 border-t border-ink-600/60 bg-ink-900/40">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <Reveal>
          <p className="eyebrow mb-3">04 / Tech Stack</p>
          <h2 className="font-display font-semibold text-3xl md:text-4xl text-mist mb-12 max-w-2xl">
            Tools I build with.
          </h2>
        </Reveal>

        <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-7 gap-3 md:gap-4">
          {techStacks.map((tech, index) => (
            <Reveal key={tech.name} delay={index * 30}>
              <div className="group flex flex-col items-center justify-center gap-3 rounded-xl border border-ink-600 bg-ink-800/40 py-5 hover:border-signal/40 hover:-translate-y-1 transition-all duration-300">
                <img
                  src={tech.logo}
                  alt={tech.name}
                  className="w-7 h-7 opacity-80 group-hover:opacity-100 transition-opacity"
                  loading="lazy"
                />
                <span className="font-mono text-[10px] tracking-wide text-mist-muted group-hover:text-mist transition-colors text-center px-1">
                  {tech.name}
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mt-10 flex flex-wrap items-center gap-3 rounded-xl border border-dashed border-ink-600 bg-ink-800/20 px-5 py-4">
            <span className="font-mono text-[11px] tracking-wider text-copper uppercase shrink-0">
              Currently learning
            </span>
            <div className="flex flex-wrap gap-2">
              {learning.map((item) => (
                <span
                  key={item}
                  className="font-mono text-[11px] text-mist-muted border border-ink-600 rounded-full px-3 py-1"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </Element>
  );
};

export default TechStackSection;
