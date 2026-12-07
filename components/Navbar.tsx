import Link from "next/link";

const links = [
  { label: "Home", href: "#home", current: true },
  { label: "Skills", href: "#skills", current: false },
  { label: "Projects", href: "#projects", current: false },
  { label: "Contact", href: "#contact", current: false },
];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b-2 border-ink bg-background">
      <nav
        aria-label="Main navigation"
        className="wrap flex items-center justify-center gap-0 px-2 py-3 sm:justify-center sm:gap-1 sm:px-4 sm:py-3.5"
      >
        {links.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            aria-current={item.current ? "page" : undefined}
            className="px-2 py-1 text-[13px] font-bold transition-colors hover:bg-brand-yellow hover:text-ink sm:px-4 sm:text-base"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}