import ScrollText from "./ScrollText";

const toolkit = [
  { label: "Frontend", items: "JavaScript, TypeScript, React, Next.js, Tailwind CSS, Redux Toolkit" },
  { label: "Backend and CMS", items: "PHP, MySQL, Firebase, WordPress" },
  { label: "Testing and design", items: "Playwright, Git, Figma" },
  { label: "Learning now", items: "Node.js, AI-powered applications, business automation" },
];

export default function AboutSection() {
  return (
    <section id="about" className="panel-ink">
      <div className="wrap py-28 md:py-40">
        <h2 className="section-title">About</h2>

        <ScrollText
          className="mt-14 max-w-[28em] font-display text-3xl font-semibold leading-[1.2] tracking-tight md:text-5xl md:leading-[1.15]"
          text="I'm a Frontend Software Engineer and fast, self-directed learner with hands-on experience across React, Next.js, TypeScript, and Tailwind CSS, plus backend and automation work in PHP, MySQL, and Firebase. I pick up new tools quickly, contribute across the stack, and deliver production-ready work in remote, collaborative teams."
        />

        <p className="mt-10 max-w-[56ch] text-xl leading-relaxed opacity-90">
          I'm currently expanding into Node.js, AI-powered applications, and business automation,
          while continuing to build practical experience and add real value to every team I work
          with.
        </p>

        <dl className="mt-20 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {toolkit.map((group) => (
            <div key={group.label}>
              <dt className="font-display text-2xl font-bold tracking-tight">{group.label}</dt>
              <dd className="mt-2 font-mono text-sm leading-relaxed opacity-85">{group.items}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-14 max-w-[56ch]">
          <h3 className="font-display text-2xl font-bold tracking-tight">Education</h3>
          <p className="mt-2 opacity-85">
            B.Eng. in Computer Engineering, Lagos State University of Science and Technology, 2025
            to 2030
          </p>
        </div>
      </div>
    </section>
  );
}
