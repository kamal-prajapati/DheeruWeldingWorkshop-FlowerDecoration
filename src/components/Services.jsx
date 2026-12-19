import React from 'react';
import { Crown, Sun, Home, Flower2, PartyPopper, Wrench, Sparkles } from 'lucide-react';
import { SERVICES } from '../data/siteData';

const ICON_MAP = { Crown, Sun, Home, Flower2, PartyPopper, Wrench };

export default function Services() {
  return (
    <section id="services" className="py-20 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold-dark">
            What We Do
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-maroon">
            Our Decoration &amp; Workshop Services
          </h2>
          <p className="mt-3 text-charcoal/70 text-sm sm:text-base">
            Strong metal fabrication aur khubsoorat phoolon ki sajawat — dono ka perfect combination.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.icon] || Sparkles;
            return (
              <div
                key={service.id}
                className="group rounded-2xl bg-white border border-gold/20 p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.accent} flex items-center justify-center text-gold-light shadow-md mb-5`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-bold text-maroon group-hover:text-maroon-light transition-colors">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal/75">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
