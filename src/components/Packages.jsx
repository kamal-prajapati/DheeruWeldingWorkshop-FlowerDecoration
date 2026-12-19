import React from 'react';
import { Check, MessageCircle } from 'lucide-react';
import { PACKAGES, BRAND, getWhatsAppLink } from '../data/siteData';

export default function Packages() {
  return (
    <section id="packages" className="py-20 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold-dark">
            Booking Options
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-maroon">
            Flexible Packages for Every Event
          </h2>
          <p className="mt-3 text-sm sm:text-base text-charcoal/70">
            Price venue size, flower choice aur event days ke hisaab se customize hota hai — seedhe
            WhatsApp par apna budget share karein.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PACKAGES.map((pkg) => {
            const waUrl = getWhatsAppLink(
              `Namaste ${BRAND.name}! Mujhe "${pkg.name}" package ka quote chahiye.`
            );
            return (
              <div
                key={pkg.name}
                className={`relative rounded-2xl p-8 flex flex-col justify-between transition-all ${
                  pkg.featured
                    ? 'bg-maroon text-ivory border-2 border-gold shadow-2xl scale-[1.02]'
                    : 'bg-white text-charcoal border border-gold/25 shadow-sm hover:shadow-lg'
                }`}
              >
                {pkg.featured && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gold text-maroon-dark text-xs font-bold uppercase tracking-wider shadow whitespace-nowrap">
                    Most Booked
                  </span>
                )}

                <div>
                  <h3
                    className={`font-serif text-2xl font-bold ${
                      pkg.featured ? 'text-gold-light' : 'text-maroon'
                    }`}
                  >
                    {pkg.name}
                  </h3>
                  <div className="mt-3 font-serif text-2xl sm:text-3xl font-bold">
                    {pkg.priceLabel}
                  </div>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      pkg.featured ? 'text-ivory/80' : 'text-charcoal/70'
                    }`}
                  >
                    {pkg.subtitle}
                  </p>

                  <ul className="mt-7 space-y-3">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            pkg.featured ? 'text-gold-light' : 'text-gold-dark'
                          }`}
                        />
                        <span className={pkg.featured ? 'text-ivory/90' : 'text-charcoal/85'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`mt-8 w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full text-sm font-bold transition-colors ${
                    pkg.featured
                      ? 'bg-gold text-maroon-dark hover:bg-gold-light'
                      : 'bg-maroon text-ivory hover:bg-maroon-light'
                  }`}
                >
                  <MessageCircle className="w-4 h-4" />
                  Get Quote on WhatsApp
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
