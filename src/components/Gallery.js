import React, { useState } from 'react';
import { X, MapPin, ZoomIn } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/siteData';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selected, setSelected] = useState(null);

  const filtered =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="gallery" className="py-20 bg-cream/65 border-y border-gold/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold-dark">
              Real Portfolio
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-maroon">
              Our Recent Work Gallery
            </h2>
            <p className="mt-2 text-sm text-charcoal/70 max-w-xl">
              Hamare asli setups dekhein — kisi bhi photo par click karke full screen me check karein.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {GALLERY_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                    active
                      ? 'bg-maroon text-gold-light shadow-md'
                      : 'bg-white text-charcoal/80 border border-gold/30 hover:border-maroon'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelected(item)}
              className="group text-left relative rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 aspect-[4/3] bg-maroon-dark focus:outline-none focus:ring-2 focus:ring-gold"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent p-5 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <span className="px-3 py-1 rounded-full bg-gold/95 text-maroon-dark text-[11px] font-bold uppercase tracking-wider shadow">
                    {item.tag}
                  </span>
                  <span className="p-2 rounded-full bg-black/45 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-4 h-4" />
                  </span>
                </div>
                <div>
                  <span className="text-xs font-medium text-gold-light">{item.category}</span>
                  <h3 className="font-serif text-xl font-bold text-white mt-0.5 leading-snug">
                    {item.title}
                  </h3>
                  <div className="mt-1 inline-flex items-center gap-1 text-xs text-white/80">
                    <MapPin className="w-3 h-3" />
                    {item.location}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-w-3xl w-full rounded-2xl overflow-hidden bg-ivory shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelected(null)}
              aria-label="Close preview"
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/70 text-white hover:bg-black"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="bg-black flex items-center justify-center max-h-[70vh] overflow-hidden">
              <img
                src={selected.image}
                alt={selected.title}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>
            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-gold-dark">
                  {selected.category}
                </span>
                <h3 className="font-serif text-2xl font-bold text-maroon mt-0.5">
                  {selected.title}
                </h3>
                <p className="text-sm text-charcoal/70">{selected.location}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
