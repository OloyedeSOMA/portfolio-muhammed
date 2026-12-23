import portrait from "../assets/portfolio_img.png";
import ReactiveName from "./ReactiveName";

const links = [
  { label: "Email", href: "mailto:oloyedemuhammed12@gmail.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/muhammed-oloyede", external: true },
  { label: "GitHub", href: "https://github.com/OloyedeSOMA", external: true },
];

export default function HeroSection() {
  return (
    <section id="top" className="pt-32 md:pt-36">
      <div className="wrap">
        <div className="grid items-end gap-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">
          <ReactiveName lines={["Oloyede", "Muhammed"]} />

          <div className="relative w-56 lg:w-full">
            <div
              aria-hidden="true"
              className="absolute inset-0 origin-bottom translate-x-4 translate-y-4 bg-signal"
              style={{ animation: "grow 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.5s backwards" }}
            />
            <div
              className="relative aspect-square overflow-hidden"
              style={{ animation: "reveal 1s cubic-bezier(0.16, 1, 0.3, 1) 0.8s backwards" }}
            >
              <img
                src={portrait}
                alt="Portrait of Oloyede Muhammed Akinwande"
                className="h-full w-full object-cover"
                style={{ animation: "settle 1.4s cubic-bezier(0.16, 1, 0.3, 1) 0.8s backwards" }}
              />
            </div>
          </div>
        </div>

        <p
          className="hero-enter mt-16 max-w-[22ch] font-display text-3xl font-semibold leading-[1.1] tracking-tight md:mt-20 md:text-5xl"
          style={{ animationDelay: "1.3s" }}
        >
          Frontend engineer in Lagos, building with React, Next.js and TypeScript.
        </p>

        <div
          className="hero-enter mt-10 grid gap-8 pb-24 md:grid-cols-[minmax(0,1fr)_auto] md:gap-24 md:pb-32"
          style={{ animationDelay: "1.45s" }}
        >
          <div>
            <p className="max-w-[44ch] text-xl leading-relaxed md:text-2xl md:leading-relaxed">
              I build interfaces in React, Next.js and TypeScript. I'm also comfortable on the
              backend with PHP, MySQL and Firebase, and I work well with remote teams.
            </p>
            <p className="mt-4 text-muted">Open to remote frontend roles and freelance work.</p>
          </div>
          <ul className="space-y-1 text-lg font-medium">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className="link"
                  {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
