import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../hooks/motion";
import projectFour from "../assets/projectFour.png";
import projectFive from "../assets/projectFive.png";
import projectTwo from "../assets/projectTwo.png";
import projectTen from "../assets/projectTen.png";

const projects = [
  {
    title: "Full-Stack E-Commerce Platform",
    tech: ["React", "Redux Toolkit", "Firebase"],
    image: projectTen,
    live: "https://ecommerce-project-site.vercel.app/",
    theme: "panel-ink",
    details: [
      "Built authentication, cart, wishlist, and quantity management",
      "Persistent state maintained across sessions",
      "Implemented Redux Toolkit for global state management",
    ],
  },
  {
    title: "OpportunityHub",
    tech: ["TypeScript", "Next.js", "Tailwind CSS", "TanStack Query", "React Hook Form", "REST APIs", "Google Analytics"],
    image: projectTwo,
    live: "https://oppurtunityhub-ng.vercel.app/",
    theme: "panel-signal",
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
    theme: "panel-mist",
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
    theme: "panel-ink",
    details: [
      "Real-time ticket management system with authentication",
      "Protected, role-based routes for support workflows",
      "Dashboard monitoring for issue tracking",
    ],
  },
];

export default function ProjectsSection() {
  const stack = useRef(null);

  // On tall desktop screens each project sticks to the top and the next one
  // slides over it. The covered panel shrinks and dims a little as it goes.
  useEffect(() => {
    const root = stack.current;
    if (!root || prefersReducedMotion()) return;

    const query = window.matchMedia("(min-width: 1024px) and (min-height: 680px)");
    const panels = [...root.querySelectorAll("[data-panel]")];
    let raf = 0;

    const clear = () => {
      panels.forEach((panel) => {
        panel.style.transform = "";
        panel.querySelector("[data-dim]").style.opacity = "0";
      });
    };

    const update = () => {
      raf = 0;
      if (!query.matches) {
        clear();
        return;
      }
      const vh = window.innerHeight;
      panels.forEach((panel, i) => {
        if (i === panels.length - 1) return;
        const nextTop = panels[i + 1].getBoundingClientRect().top;
        const covered = Math.min(1, Math.max(0, 1 - nextTop / vh));
        panel.style.transform = `scale(${1 - 0.06 * covered})`;
        panel.querySelector("[data-dim]").style.opacity = String(0.5 * covered);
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
    <section id="work">
      <div className="wrap pb-12 pt-24 md:pt-36">
        <h2 className="section-title">Work</h2>
      </div>

      <div ref={stack} className="px-3 md:px-6">
        {projects.map((p, i) => (
          <article
            key={p.title}
            data-panel
            className={`${p.theme} relative mb-4 origin-top overflow-hidden rounded-[1.75rem] stack:sticky stack:top-0 stack:mb-0 stack:h-[100svh] stack:rounded-[2.25rem]`}
            style={{ zIndex: i + 1 }}
          >
            <div className="relative flex h-full flex-col gap-8 px-6 pb-8 pt-10 stack:justify-center stack:pb-12 stack:pt-24 lg:px-16">
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-12">
                <h3 className="max-w-[18ch] font-display text-4xl font-bold leading-[0.95] tracking-tight md:text-6xl">
                  {p.title}
                </h3>
                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link w-fit shrink-0 text-lg font-semibold"
                >
                  Visit the live site
                </a>
              </div>

              <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open the ${p.title} live site`}
                  className="block overflow-hidden rounded-xl lg:col-span-7"
                >
                  <img
                    src={p.image}
                    alt={`Screenshot of ${p.title}`}
                    className="block h-auto w-full"
                    loading="lazy"
                  />
                </a>
                <div className="lg:col-span-5">
                  <p className="font-mono text-sm leading-relaxed opacity-80">{p.tech.join(", ")}</p>
                  <ul className="mt-4 list-disc space-y-3 pl-5 text-lg leading-snug">
                    {p.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <span
              data-dim
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-black opacity-0"
            />
          </article>
        ))}
      </div>

      <div className="wrap pt-16 md:pt-24">
        <div className="max-w-[60ch]">
          <h3 className="font-display text-3xl font-bold tracking-tight md:text-4xl">KodeCamp LMS</h3>
          <p className="mt-2 font-mono text-sm text-muted">React, TypeScript, Tailwind CSS, Playwright</p>
          <p className="mt-4 text-lg">
            Contributed to redesigning the internal KodeCamp Learning Management System, built
            reusable UI components to improve design consistency, and maintained Playwright E2E
            test coverage while resolving production frontend bugs. It is an internal product, so
            there is no public link.
          </p>
        </div>
      </div>
    </section>
  );
}
