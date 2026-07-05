import { useEffect, useState } from "react";
import { profile } from "../data/portfolioData";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#work", label: "Work" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-void/90 backdrop-blur border-b border-line" : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <a href="#top" className="font-display text-lg font-semibold text-ink">
          <span className="text-amber">&lt;</span>
          {profile.name}
          <span className="text-amber">/&gt;</span>
        </a>

        <ul className="hidden md:flex items-center gap-8 font-mono text-sm text-muted">
          {links.map((l, i) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="hover:text-amber transition-colors"
              >
                <span className="text-amber-dim">0{i + 1}.</span> {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* <a
          href="#contact"
          className="hidden md:inline-flex items-center rounded-md border border-amber px-4 py-2 text-sm font-medium text-amber hover:bg-amber hover:text-void transition-colors"
        >
          Hire me
        </a> */}

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
          className="md:hidden text-ink"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-surface border-t border-line px-6 py-4 flex flex-col gap-4 font-mono text-sm">
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-muted hover:text-amber transition-colors"
            >
              <span className="text-amber-dim">0{i + 1}.</span> {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="inline-flex justify-center rounded-md border border-amber px-4 py-2 text-amber"
          >
            Hire me
          </a>
        </div>
      )}
    </header>
  );
}
