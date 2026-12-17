const links = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function NavBar() {
  return (
    <header className="wrap flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 py-6">
      <a href="#top" className="semi-condensed text-xl">
        Oloyede Muhammed
      </a>
      <nav aria-label="Primary" className="flex flex-wrap gap-x-6 gap-y-1 font-display font-medium">
        {links.map((l) => (
          <a key={l.href} href={l.href} className="link">
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
