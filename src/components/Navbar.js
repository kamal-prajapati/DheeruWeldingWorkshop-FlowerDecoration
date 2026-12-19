import React, { useState } from 'react';
import { Menu, X, Phone, Sparkles } from 'lucide-react';
import { BRAND } from '../data/siteData';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#gallery' },
  { label: 'Packages', href: '#packages' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-ivory/95 backdrop-blur-md border-b border-gold/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5 min-w-0">
          <div className="w-10 h-10 rounded-full bg-maroon flex items-center justify-center border border-gold/60 shadow-sm shrink-0">
            <Sparkles className="w-5 h-5 text-gold-light" />
          </div>
          <div className="leading-tight truncate">
            <span className="block font-serif text-lg sm:text-xl font-bold tracking-wide text-maroon truncate">
              Dheeru Welding &amp; Decor
            </span>
            <span className="block text-[10px] uppercase tracking-[0.2em] text-gold-dark font-semibold truncate">
              Flower Decoration &amp; Fabrication
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-8 shrink-0">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-charcoal/80 hover:text-maroon transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={`tel:${BRAND.phoneDisplay.replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-maroon text-ivory text-sm font-semibold hover:bg-maroon-light transition-colors shadow-sm"
          >
            <Phone className="w-4 h-4 text-gold-light" />
            Call Now
          </a>
        </nav>

        <div className="flex md:hidden items-center gap-2 shrink-0">
          <a
            href={`tel:${BRAND.phoneDisplay.replace(/\s+/g, '')}`}
            aria-label="Call Dheeru Workshop & Flower Decoration"
            className="p-2.5 rounded-full bg-maroon text-gold-light"
          >
            <Phone className="w-4 h-4" />
          </a>
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle Menu"
            className="p-2 rounded-lg text-maroon hover:bg-cream"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-ivory border-t border-gold/20 px-4 py-4 space-y-3 shadow-lg">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-base font-medium text-charcoal hover:text-maroon border-b border-gold/10 last:border-0"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
