import { Element } from "react-scroll";
import { Code2, Workflow, Zap, Linkedin, Github, Mail } from "lucide-react";
import Reveal from "./Reveal";

const highlights = [
  {
    icon: Code2,
    title: "Frontend Engineering",
    desc: "Building responsive, accessible interfaces with React, Next.js, and TypeScript.",
  },
  {
    icon: Workflow,
    title: "Full-Stack Curiosity",
    desc: "Comfortable extending into PHP, MySQL, and Firebase to ship complete features.",
  },
  {
    icon: Zap,
    title: "Fast, Self-Directed Learning",
    desc: "Picking up new tools quickly and contributing across the stack from day one.",
  },
];

export default function AboutSection() {
  return (
    <Element name="about" id="about" className="relative py-24 md:py-32 border-t border-ink-600/60">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <Reveal>
          <p className="eyebrow mb-3">01 / About</p>
          <h2 className="font-display font-semibold text-3xl md:text-4xl text-mist mb-10 max-w-2xl">
            A developer who cares about the details.
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-[0.9fr,1.1fr] gap-12 md:gap-16 min-w-0">
          <Reveal delay={80}>
            <div className="rounded-2xl border border-ink-600 bg-ink-800/50 p-6 md:p-7 h-full flex flex-col justify-between min-w-0">
              <div>
                <h3 className="font-display text-lg font-semibold text-mist">
                  Oloyede Muhammed Akinwande
                </h3>
                <p className="text-signal text-sm font-mono mt-1">Frontend Software Engineer</p>
                <p className="text-mist-muted text-sm mt-1">Lagos, Nigeria</p>
              </div>
              <div className="mt-8 flex flex-col gap-2.5">
                <a
                  href="https://www.linkedin.com/in/muhammed-oloyede"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-mist-muted hover:text-signal transition-colors w-fit"
                >
                  <Linkedin size={18} />
                  Connect on LinkedIn
                </a>
                <a
                  href="https://github.com/OloyedeSOMA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-mist-muted hover:text-signal transition-colors w-fit"
                >
                  <Github size={18} />
                  GitHub
                </a>
                <a
                  href="mailto:oloyedemuhammed12@gmail.com"
                  className="inline-flex items-start gap-2 text-sm text-mist-muted hover:text-signal transition-colors w-fit max-w-full"
                >
                  <Mail size={18} className="shrink-0 mt-0.5" />
                  <span className="break-all">oloyedemuhammed12@gmail.com</span>
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="text-mist-muted leading-relaxed space-y-5 text-[15px] md:text-base">
              <p>
                I'm a Frontend Software Engineer and fast, self-directed
                learner with hands-on experience across React, Next.js,
                TypeScript, and Tailwind CSS, plus backend and automation work
                in PHP, MySQL, and Firebase. I pick up new tools quickly,
                contribute across the stack, and deliver production-ready
                work in remote, collaborative teams.
              </p>
              <p>
                I'm currently expanding into Node.js, AI-powered applications,
                and business automation — while continuing to build practical
                experience and add real value to every team I work with.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="grid sm:grid-cols-3 gap-5 mt-14">
          {highlights.map((h, i) => (
            <Reveal key={h.title} delay={i * 100}>
              <div className="group h-full rounded-2xl border border-ink-600 bg-ink-800/40 p-6 hover:border-signal/40 hover:bg-ink-800/70 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-signal/10 flex items-center justify-center mb-4 group-hover:bg-signal/20 transition-colors">
                  <h.icon size={20} className="text-signal" />
                </div>
                <h4 className="font-display font-semibold text-mist mb-2">{h.title}</h4>
                <p className="text-sm text-mist-muted leading-relaxed">{h.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Element>
  );
}
