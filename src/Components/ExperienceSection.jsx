import { Element } from "react-scroll";
import { Briefcase } from "lucide-react";
import Reveal from "./Reveal";

const experience = [
  {
    role: "Frontend Developer Intern",
    company: "CircOrange (Remote)",
    duration: "Jul 2026 — Present",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "React Hook Form", "TanStack Query"],
    details: [
      "Building a job and internship discovery platform connecting Nigerian students with SIWES placements, internships, and entry-level roles",
      "Designing responsive, accessible interfaces focused on usability and performance",
      "Integrating authentication and REST APIs for secure, production-ready user flows",
    ],
  },
  {
    role: "Frontend Developer (Contract)",
    company: "CozyKey Collection",
    duration: "Jul 2026 — Present",
    tech: ["React", "WordPress", "PHP", "MySQL"],
    details: [
      "Leading frontend modernization of the rental platform",
      "Designed and built a custom plugin to automate weekly waste collection scheduling",
      "Integrated occupancy-driven frontend behaviour and advised on PMS/CRM integration",
    ],
  },
  {
    role: "WordPress Developer (Contract)",
    company: "CozyKey Collection",
    duration: "May 2026 — Jul 2026",
    tech: ["WordPress", "PHP", "MySQL"],
    details: [
      "Developed custom functionality to extend the existing WordPress platform",
      "Analyzed the database structure and recommended improvements for future scalability",
      "Supported the transition from short-term to long-term rental workflows",
    ],
  },
  {
    role: "Frontend Developer Intern",
    company: "KodeHauz (Remote)",
    duration: "Jan 2026 — May 2026",
    tech: ["React", "TypeScript", "Tailwind CSS", "Playwright"],
    details: [
      "Contributed to redesigning the internal KodeCamp Learning Management System (LMS)",
      "Built reusable UI components to improve design consistency and maintainability",
      "Resolved roughly 40% of frontend bugs on the live site, contributing to an estimated 15% increase in UX quality",
    ],
  },
  {
    role: "Freelance Frontend Developer",
    company: "Self-employed",
    duration: "Aug 2025 — Present",
    tech: ["React", "WordPress", "Firebase"],
    details: [
      "Building responsive websites and landing pages for clients",
      "Customizing WordPress sites and integrating REST APIs and Firebase",
      "Improving responsiveness, UI quality, and client-requested functionality",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <Element name="experience" id="experience" className="relative py-24 md:py-28 border-t border-ink-600/60 bg-ink-900/40">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <Reveal>
          <p className="eyebrow mb-3">02 / Experience</p>
          <h2 className="font-display font-semibold text-3xl md:text-4xl text-mist mb-12 max-w-2xl">
            Where I've worked.
          </h2>
        </Reveal>

        <div className="relative max-w-3xl">
          <div className="absolute left-[27px] top-2 bottom-2 w-px bg-gradient-to-b from-signal/60 via-ink-600 to-transparent" />
          <div className="space-y-8">
            {experience.map((job, i) => (
              <Reveal key={`${job.role}-${job.company}-${job.duration}`} delay={i * 90}>
                <div className="relative pl-[70px]">
                  <div className="node-dot absolute left-0 top-0 w-14 h-14 rounded-2xl bg-ink-800 border border-ink-600 flex items-center justify-center">
                    <Briefcase size={20} className="text-signal" />
                  </div>
                  <div className="rounded-2xl border border-ink-600 bg-ink-800/40 p-5 md:p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="font-display font-semibold text-mist text-lg">{job.role}</h3>
                      <span className="font-mono text-xs text-signal/80">{job.duration}</span>
                    </div>
                    <p className="text-mist-muted text-sm mt-1">{job.company}</p>

                    <div className="flex flex-wrap gap-1.5 mt-4 mb-4">
                      {job.tech.map((t) => (
                        <span
                          key={t}
                          className="font-mono text-[10px] tracking-wide text-signal/90 bg-signal/10 border border-signal/20 rounded-full px-2.5 py-1"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <ul className="space-y-2">
                      {job.details.map((point, idx) => (
                        <li key={idx} className="text-sm text-mist-muted leading-relaxed pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-signal/50">
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Element>
  );
};

export default ExperienceSection;
