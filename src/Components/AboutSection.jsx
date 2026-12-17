const toolkit = [
  {
    label: "Frontend",
    items: "JavaScript, TypeScript, React, Next.js, Tailwind CSS, Redux Toolkit",
  },
  {
    label: "Backend and CMS",
    items: "PHP, MySQL, Firebase, WordPress",
  },
  {
    label: "Testing and design",
    items: "Playwright, Git, Figma",
  },
  {
    label: "Learning now",
    items: "Node.js, AI-powered applications, business automation",
  },
  {
    label: "Education",
    items:
      "B.Eng. in Computer Engineering, Lagos State University of Science and Technology, 2025 to 2030",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="pt-28 md:pt-40">
      <div className="wrap">
        <h2 className="section-title">About</h2>

        <div className="mt-14 grid gap-14 md:grid-cols-2 md:gap-16">
          <div className="max-w-[60ch] space-y-5 text-lg leading-[1.7]">
            <p>
              I'm a Frontend Software Engineer and fast, self-directed learner
              with hands-on experience across React, Next.js, TypeScript, and
              Tailwind CSS, plus backend and automation work in PHP, MySQL, and
              Firebase. I pick up new tools quickly, contribute across the
              stack, and deliver production-ready work in remote, collaborative
              teams.
            </p>
            <p>
              I'm currently expanding into Node.js, AI-powered applications,
              and business automation, while continuing to build practical
              experience and add real value to every team I work with.
            </p>
          </div>

          <dl className="space-y-6">
            {toolkit.map((group) => (
              <div key={group.label}>
                <dt className="semi-condensed text-xl">{group.label}</dt>
                <dd className="mt-1 max-w-[48ch]">{group.items}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
