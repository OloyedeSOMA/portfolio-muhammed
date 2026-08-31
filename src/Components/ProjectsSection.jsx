import { Element } from "react-scroll";
import { ArrowUpRight, Check, Lock } from "lucide-react";
import projectFour from "../assets/projectFour.png";
import projectFive from "../assets/projectFive.png";
import projectTwo from "../assets/projectTwo.png";
import projectTen from "../assets/projectTen.png";
import Reveal from "./Reveal";

const projects = [
  {
    title: "Full-Stack E-Commerce Platform",
    tech: ["React", "Redux Toolkit", "Firebase"],
    image: projectTen,
    live: "https://ecommerce-project-site.vercel.app/",
    details: [
      "Built authentication, cart, wishlist, and quantity management",
      "Persistent state maintained across sessions",
      "Implemented Redux Toolkit for global state management",
    ],
  },
  {
    title: "OpportunityHub",
    tech: ["Typescript", "Next.js", "Tailwind CSS", "TanStack Query", "React Hook Form", "REST APIs", "Google Analytics"],
    image: projectTwo,
    live: "https://oppurtunityhub-ng.vercel.app/",
    details: [
      "Built a job and internship discovery platform connecting Nigerian students with SIWES placements, internships, and entry-level roles",
      "Designed responsive, accessible interfaces focused on usability and performance",
      "Integrated authentication and REST APIs, plus Google Analytics to support product decisions with data",
    ],
  },
  {
    title: "CleanCity+",
    tech: ["React", "Tailwind CSS"],
    image: projectFive,
    live: "https://cleancity-seven.vercel.app/",
    details: [
      "Designed a sustainability-focused engagement platform",
      "Lets users log waste, track progress, and earn achievement badges",
      "Built engagement-tracking features with a clean, simple UI",
    ],
  },
  {
    title: "Ticket Manager Pro",
    tech: ["React", "Firebase"],
    image: projectFour,
    live: "https://ticket-app-react-one.vercel.app/",
    details: [
      "Real-time ticket management system with authentication",
      "Protected, role-based routes for support workflows",
      "Dashboard monitoring for issue tracking",
    ],
  },
  {
    title: "KodeCamp LMS",
    tech: ["React", "TypeScript", "Tailwind CSS", "Playwright"],
    image: null,
    live: null,
    details: [
      "Contributed to redesigning the internal KodeCamp Learning Management System",
      "Built reusable UI components to improve design consistency",
      "Maintained Playwright E2E test coverage and resolved production frontend bugs",
    ],
  },
];

const ProjectsSection = () => {
  return (
    <Element name="projects" id="projects" className="relative py-24 md:py-28 border-t border-ink-600/60 bg-ink-900/40">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <Reveal>
          <p className="eyebrow mb-3">05 / Projects</p>
          <h2 className="font-display font-semibold text-3xl md:text-4xl text-mist mb-12 max-w-2xl">
            Things I've shipped.
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={i * 100}>
              <div className="group h-full flex flex-col rounded-2xl border border-ink-600 bg-ink-800/40 overflow-hidden hover:border-signal/40 transition-colors">
                <div className="relative overflow-hidden aspect-[16/10] bg-ink-900">
                  {project.image ? (
                    <>
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 to-transparent" />
                    </>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="font-mono text-xs text-mist-faint tracking-wider">
                        INTERNAL PRODUCT
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-display font-semibold text-lg text-mist mb-2">
                    {project.title}
                  </h3>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[10px] tracking-wide text-signal/90 bg-signal/10 border border-signal/20 rounded-full px-2.5 py-1"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <ul className="space-y-2 mb-6 flex-1">
                    {project.details.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-mist-muted">
                        <Check size={15} className="text-signal mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {project.live ? (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-mist hover:text-signal transition-colors w-fit"
                    >
                      Live demo
                      <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>
                  ) : (
                    <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-mist-faint w-fit">
                      <Lock size={14} />
                      Private repository
                    </span>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Element>
  );
};

export default ProjectsSection;
