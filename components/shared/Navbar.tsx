"use client";

import Link from "next/link";
import { useState } from "react";

interface NavLink {
  label: string;
  href: string;
}

interface NavbarProps {
  logo: string;
  links: NavLink[];
  ctaText: string;
  ctaHref: string;
}

export default function Navbar({ logo, links, ctaText, ctaHref }: NavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.06] bg-[#0a0a0a]/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-white font-display font-bold text-lg tracking-tight shrink-0">
          {logo}
        </Link>
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-white/50 font-body text-sm hover:text-white transition-colors duration-200">
              {link.label}
            </Link>
          ))}
        </div>
        <Link href={ctaHref} className="hidden md:inline-flex px-4 py-2 bg-white text-black text-sm font-semibold rounded-lg hover:bg-white/90 transition-all duration-200">
          {ctaText}
        </Link>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="md:hidden text-white/70 hover:text-white p-1 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
          aria-label="Toggle menu"
        >
          {open ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-white/[0.06] bg-[#0a0a0a]/95 backdrop-blur-xl px-6 py-5 flex flex-col gap-5">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-white/50 font-body text-sm hover:text-white transition-colors duration-200" onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
          <Link href={ctaHref} className="inline-flex px-4 py-2 bg-white text-black text-sm font-semibold rounded-lg hover:bg-white/90 transition-all duration-200 w-fit" onClick={() => setOpen(false)}>
            {ctaText}
          </Link>
        </div>
      )}
    </nav>
  );
}
