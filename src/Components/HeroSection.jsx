import portfolio from "../assets/portfolio_img.png";

export default function HeroSection() {
  return (
    <section id="top">
      <div className="wrap pt-10 md:pt-16">
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-14">
          <h1 className="condensed text-[clamp(3rem,10vw,7.5rem)] leading-[0.88]">
            <span className="block overflow-hidden pb-[0.08em]">
              <span className="block animate-rise">Oloyede</span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span className="block animate-rise [animation-delay:120ms]">Muhammed</span>
            </span>
          </h1>

          <img
            src={portfolio}
            alt="Portrait of Oloyede Muhammed Akinwande"
            className="aspect-[4/5] w-48 object-cover lg:w-full"
          />
        </div>
      </div>

      <div className="mt-10 bg-danfo md:mt-14">
        <div className="wrap py-5 md:py-6">
          <p className="semi-condensed max-w-[36ch] text-2xl leading-tight md:text-3xl">
            Frontend engineer in Lagos, building with React, Next.js and TypeScript.
          </p>
        </div>
      </div>
      <div className="h-3 bg-asphalt" />

      <div className="wrap mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-14">
        <div>
          <p className="max-w-[42ch] text-xl leading-[1.5] md:text-2xl">
            I build interfaces in React, Next.js and TypeScript. I'm also
            comfortable on the backend with PHP, MySQL and Firebase, and I
            work well with remote teams.
          </p>
          <p className="mt-5 text-muted">
            Open to remote frontend roles and freelance work.
          </p>
        </div>
        <ul className="space-y-1 font-display font-medium">
          <li>
            <a href="mailto:oloyedemuhammed12@gmail.com" className="link">
              Email
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/muhammed-oloyede"
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a
              href="https://github.com/OloyedeSOMA"
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              GitHub
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
