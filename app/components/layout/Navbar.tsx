"use client";

import { useCallback, useRef, useState } from "react";
import { useScrollDirection } from "../../hooks/useScrollDirection";
import { getLenis } from "../../hooks/useLenis";

export default function Navbar() {
  const { direction, scrollY } = useScrollDirection();
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  const isBlurred = scrollY > 80;
  const isHidden = direction === "down" && scrollY > 200;

  const scrollTo = useCallback((hash: string) => {
    const lenis = getLenis();
    const target = document.querySelector(hash) as HTMLElement | null;
    if (lenis && target) {
      lenis.scrollTo(target, { offset: 0, duration: 1.5 });
    } else if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      scrollTo(href);
      setMenuOpen(false);
    },
    [scrollTo]
  );

  const navLinks = [
    { href: "#quests", label: "Quests" },
    { href: "#chronicles", label: "Chronicles" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        transform: isHidden ? "translateY(-100%)" : "translateY(0)",
        background: isBlurred ? "rgba(5,5,5,0.85)" : "transparent",
        backdropFilter: isBlurred ? "blur(12px)" : "none",
        borderBottom: isBlurred ? "1px solid rgba(201,168,76,0.1)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => handleClick(e, "#hero")}
          className="font-[family-name:var(--font-cinzel)] text-lg font-bold tracking-widest text-[#f5f0e8] hover:text-[#c9a84c] transition-colors duration-300"
        >
          RS
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleClick(e, link.href)}
              className="font-[family-name:var(--font-cinzel)] text-xs tracking-[0.3em] uppercase text-[#8a8a8a] hover:text-[#c9a84c] transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className="block w-6 h-px bg-[#f5f0e8] transition-all duration-300"
            style={{
              transform: menuOpen ? "translateY(4px) rotate(45deg)" : "none",
            }}
          />
          <span
            className="block w-6 h-px bg-[#f5f0e8] transition-all duration-300"
            style={{ opacity: menuOpen ? 0 : 1 }}
          />
          <span
            className="block w-6 h-px bg-[#f5f0e8] transition-all duration-300"
            style={{
              transform: menuOpen ? "translateY(-4px) rotate(-45deg)" : "none",
            }}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className="md:hidden fixed inset-0 bg-[#050505] z-40 flex flex-col items-center justify-center gap-10 transition-all duration-500"
        style={{
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "auto" : "none",
        }}
      >
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={(e) => handleClick(e, link.href)}
            className="font-[family-name:var(--font-cinzel)] text-2xl tracking-[0.4em] uppercase text-[#f5f0e8] hover:text-[#c9a84c] transition-colors"
          >
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
