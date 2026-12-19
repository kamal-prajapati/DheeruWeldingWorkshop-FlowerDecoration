import React from 'react';
import { Sparkles } from 'lucide-react';
import { BRAND } from '../data/siteData';

export default function Footer() {
  return (
    <footer className="bg-maroon-dark text-ivory/80 border-t border-gold/25 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <Sparkles className="w-5 h-5 text-gold-light shrink-0" />
          <span className="font-serif text-lg sm:text-xl font-bold text-ivory">
            {BRAND.name}
          </span>
        </div>
        <p className="text-xs text-ivory/65 text-center sm:text-right">
          &copy; {new Date().getFullYear()} {BRAND.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
