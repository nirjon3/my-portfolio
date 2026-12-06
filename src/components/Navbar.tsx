"use client";

import { useEffect, useState } from "react";

const navLinks = [
  { href: "#home", label: "Home", active: true },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 left-0 w-full bg-[#030908]/90 backdrop-blur-xl z-50 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        {/* Left Logo */}
        <a href="#home" className="flex items-center gap-3 group">
          <span className="w-9 h-9 rounded-xl bg-[#20E878] text-[#030908] font-bold text-lg flex items-center justify-center shadow-[0_0_18px_rgba(32,232,120,0.4)] group-hover:scale-105 transition-transform">
            A
          </span>
          <span className="text-lg font-bold tracking-tight text-white">
            Abdul Ahad
          </span>
        </a>

        {/* Center Nav Links */}
        <nav
          className="hidden md:flex items-center space-x-7 text-sm font-medium"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative py-2 transition-colors ${
                link.active
                  ? "text-[#20E878] after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#20E878]"
                  : "text-gray-300 hover:text-[#20E878]"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right CTA Button */}
        <div className="hidden md:block">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#071410] border border-[#20E878]/50 text-sm font-semibold text-white hover:bg-[#20E878] hover:text-[#030908] transition-all shadow-[0_0_20px_rgba(32,232,120,0.12)]"
          >
            Let&apos;s Talk <span>→</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="md:hidden p-2 -mr-2 text-gray-200 hover:text-[#20E878] transition-colors"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.75}
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.75}
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 7h16M4 12h16M4 17h16"
              />
            </svg>
          )}
        </button>
      </div>

      {isOpen && (
        <div
          id="mobile-menu"
          className="md:hidden bg-[#030908]/95 backdrop-blur-xl border-t border-white/10"
        >
          <nav
            className="max-w-7xl mx-auto px-6 py-4 flex flex-col space-y-2 text-sm font-medium text-gray-300"
            aria-label="Mobile navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`py-2 border-b border-white/5 last:border-none transition-colors ${
                  link.active ? "text-[#20E878]" : "hover:text-[#20E878]"
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#071410] border border-[#20E878]/50 text-sm font-semibold text-white"
            >
              Let&apos;s Talk →
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
