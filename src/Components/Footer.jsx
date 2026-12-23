export default function Footer() {
  return (
    <footer id="contact" className="panel-signal">
      <div className="wrap py-24 md:py-36">
        <h2 className="section-title">Contact</h2>

        <p className="mt-10 max-w-[34ch] font-display text-2xl font-semibold leading-snug tracking-tight md:text-4xl">
          Looking for a frontend developer on your team or a site built for your business? Send me
          a message.
        </p>

        <a
          href="mailto:oloyedemuhammed12@gmail.com"
          className="link mt-8 inline-block break-all font-display font-extrabold leading-tight tracking-tight"
          style={{ fontSize: "clamp(1.35rem, 5vw, 4.75rem)" }}
        >
          oloyedemuhammed12@gmail.com
        </a>

        <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-2 text-lg font-medium">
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

        <p className="mt-20 text-sm">© 2026 Oloyede Muhammed Akinwande</p>
      </div>
    </footer>
  );
}
