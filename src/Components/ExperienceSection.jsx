const experience = [
  {
    role: "Frontend Developer Intern",
    company: "CircOrange (Remote)",
    duration: "Jul 2026 to present",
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
    duration: "Jul 2026 to present",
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
    duration: "May 2026 to Jul 2026",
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
    duration: "Jan 2026 to May 2026",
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
    duration: "Aug 2025 to present",
    tech: ["React", "WordPress", "Firebase"],
    details: [
      "Building responsive websites and landing pages for clients",
      "Customizing WordPress sites and integrating REST APIs and Firebase",
      "Improving responsiveness, UI quality, and client-requested functionality",
    ],
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="pt-28 md:pt-40">
      <div className="wrap">
        <h2 className="section-title">Experience</h2>

        <ol className="mt-14 space-y-14">
          {experience.map((job) => (
            <li
              key={`${job.role}-${job.company}-${job.duration}`}
              className="grid gap-x-12 gap-y-2 md:grid-cols-[200px_minmax(0,1fr)]"
            >
              <p className="font-display font-semibold tabular-nums text-muted">{job.duration}</p>
              <div className="max-w-[62ch]">
                <h3 className="semi-condensed text-2xl leading-tight">{job.role}</h3>
                <p className="font-display font-medium">{job.company}</p>
                <p className="mt-1 font-display text-sm font-medium text-muted">
                  {job.tech.join(", ")}
                </p>
                <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
                  {job.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
