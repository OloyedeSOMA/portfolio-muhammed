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

export default function ProjectsSection() {
  return (
    <section id="work" className="pt-24 md:pt-36">
      <div className="wrap">
        <h2 className="section-title">Work</h2>

        <div className="mt-14 space-y-20 md:space-y-28">
          {projects.map((p) => (
            <article key={p.title} className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="min-w-0 lg:col-span-7">
                {p.image ? (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${p.title} live site`}
                    className="block bg-asphalt"
                  >
                    <img
                      src={p.image}
                      alt={`Screenshot of ${p.title}`}
                      className="block h-auto w-full"
                      loading="lazy"
                    />
                  </a>
                ) : (
                  <div className="flex aspect-[16/10] items-end bg-asphalt p-6 text-concrete">
                    <p className="font-display font-medium">
                      Internal product. The source is private.
                    </p>
                  </div>
                )}
              </div>

              <div className="min-w-0 lg:col-span-5">
                <h3 className="condensed text-4xl leading-none md:text-5xl">{p.title}</h3>
                <p className="mt-3 font-display text-sm font-medium text-muted">
                  {p.tech.join(", ")}
                </p>
                <ul className="mt-5 list-disc space-y-2 pl-5 marker:text-muted">
                  {p.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
                {p.live && (
                  <p className="mt-6 font-display font-semibold">
                    <a href={p.live} target="_blank" rel="noopener noreferrer" className="link">
                      Visit the live site
                    </a>
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
