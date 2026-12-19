import React from 'react';
import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react';
import { BRAND, STATS, getWhatsAppLink } from '../data/siteData';

export default function Hero() {
  const waHref = getWhatsAppLink(
    `Namaste! ${BRAND.name} se mujhe shaadi ki sajawat / event decoration ke baare me quote chahiye.`
  );

  return (
    <section id="top" className="relative overflow-hidden bg-maroon-dark text-ivory">
      {/* Real uploaded wedding entry photo as hero background */}
      <img
        src={BRAND.heroImage}
        alt="Grand Red Floral Wedding Entry Walkway"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#2D070D]/95 via-[#4A0E17]/85 to-[#2D070D]/70" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/20 border border-gold/50 text-gold-light text-xs font-semibold uppercase tracking-[0.2em] mb-6 backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5" />
            {BRAND.subtitle}
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold leading-tight tracking-tight text-ivory">
            Dheeru Welding Workshop &amp;{' '}
            <span className="italic text-gold-light">Flower Decoration</span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-ivory/85 leading-relaxed max-w-2xl">
            Shaadi ka royal stage, haldi-mehndi backdrop, full house decoration, fresh varmala, car
            &amp; birthday setup — aur majboot custom iron arches / trusses sab kuch ek hi bharosemand
            jagah par.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gold text-maroon-dark font-bold text-sm hover:bg-gold-light transition-colors shadow-lg"
            >
              <MessageCircle className="w-4 h-4" />
              Get Free WhatsApp Quote
            </a>
            <a
              href="#gallery"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-gold/60 bg-black/20 backdrop-blur-sm text-ivory font-semibold text-sm hover:bg-gold/15 transition-colors"
            >
              View Real Photos (10)
              <ArrowRight className="w-4 h-4 text-gold-light" />
            </a>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-gold/30 pt-10">
          {STATS.map((item) => (
            <div key={item.label}>
              <div className="font-serif text-3xl sm:text-4xl font-bold text-gold-light">
                {item.value}
              </div>
              <div className="mt-1 text-xs sm:text-sm text-ivory/80 tracking-wide">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
