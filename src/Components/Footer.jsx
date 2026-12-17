export default function Footer() {
  return (
    <footer id="contact" className="on-dark mt-28 bg-asphalt text-concrete md:mt-40">
      <div className="h-3 bg-danfo" />
      <div className="wrap py-16 md:py-24">
        <h2 className="section-title">Contact</h2>

        <p className="mt-10 max-w-[40ch] text-xl md:text-2xl">
          Looking for a frontend developer on your team or a site built for
          your business? Send me a message.
        </p>

        <a
          href="mailto:oloyedemuhammed12@gmail.com"
          className="link semi-condensed mt-6 inline-block break-all text-[clamp(1.75rem,6vw,3.75rem)] leading-tight"
        >
          oloyedemuhammed12@gmail.com
        </a>

        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-2 font-display font-medium">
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
          <li>
            <a href="#top" className="link">
              Back to top
            </a>
          </li>
        </ul>

        <p className="mt-16 text-sm opacity-70">© 2026 Oloyede Muhammed Akinwande</p>
      </div>
    </footer>
  );
}
