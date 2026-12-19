import React, { useState } from 'react';
import { Phone, Mail, MapPin, Instagram, Send, CheckCircle2 } from 'lucide-react';
import { BRAND, getWhatsAppLink } from '../data/siteData';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    eventDate: '',
    eventType: 'Complete Wedding Decoration',
    city: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = [
      `Namaste ${BRAND.name}! Nayi booking inquiry:`,
      `• Name: ${form.name}`,
      `• Phone: ${form.phone}`,
      `• Service: ${form.eventType}`,
      `• Date: ${form.eventDate || 'Not finalized'}`,
      `• Location: ${form.city || BRAND.city}`,
      form.notes ? `• Details: ${form.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    setSubmitted(true);
    window.open(getWhatsAppLink(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="py-20 bg-cream/55 border-t border-gold/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold-dark">
              Book Your Date
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-maroon">
              Let&rsquo;s Plan Your Celebration
            </h2>
            <p className="mt-4 text-sm sm:text-base text-charcoal/75 leading-relaxed">
              Apni event date aur venue details bhejiye — hum aapse seedhe call ya WhatsApp par
              contact karke best design aur quotation share karenge.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-maroon text-gold-light flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-charcoal/60">
                    Call / WhatsApp
                  </div>
                  <a
                    href={`tel:${BRAND.phoneDisplay.replace(/\s+/g, '')}`}
                    className="font-semibold text-maroon hover:underline"
                  >
                    {BRAND.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-maroon text-gold-light flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-charcoal/60">Email</div>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="font-semibold text-maroon hover:underline"
                  >
                    {BRAND.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-maroon text-gold-light flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-charcoal/60">Workshop</div>
                  <div className="font-medium text-charcoal/85">{BRAND.address}</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-maroon text-gold-light flex items-center justify-center shrink-0">
                  <Instagram className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-charcoal/60">Instagram</div>
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-maroon hover:underline"
                  >
                    Update Instagram Handle
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-white border border-gold/25 p-7 sm:p-9 shadow-lg space-y-5"
            >
              {submitted && (
                <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  Aapki inquiry WhatsApp par open ho rahi hai.
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="e.g., Aman Verma"
                    className="w-full px-4 py-2.5 rounded-xl border border-gold/30 bg-ivory/40 focus:outline-none focus:ring-2 focus:ring-gold text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    required
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="e.g., 98765 43210"
                    className="w-full px-4 py-2.5 rounded-xl border border-gold/30 bg-ivory/40 focus:outline-none focus:ring-2 focus:ring-gold text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-1.5">
                    Service Needed
                  </label>
                  <select
                    name="eventType"
                    value={form.eventType}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-gold/30 bg-ivory/40 focus:outline-none focus:ring-2 focus:ring-gold text-sm"
                  >
                    <option>Complete Wedding Decoration</option>
                    <option>Stage &amp; Reception Decor</option>
                    <option>Haldi &amp; Mehndi Setup</option>
                    <option>House Decor &amp; Entry Walkway</option>
                    <option>Fresh Varmala / Jaimala</option>
                    <option>Car / Welcome Baby / Birthday</option>
                    <option>Welding &amp; Frame Fabrication</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-1.5">
                    Event Date
                  </label>
                  <input
                    type="date"
                    name="eventDate"
                    value={form.eventDate}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-gold/30 bg-ivory/40 focus:outline-none focus:ring-2 focus:ring-gold text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-1.5">
                  Venue / Village / City
                </label>
                <input
                  type="text"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  placeholder="Enter venue or city"
                  className="w-full px-4 py-2.5 rounded-xl border border-gold/30 bg-ivory/40 focus:outline-none focus:ring-2 focus:ring-gold text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/70 mb-1.5">
                  Extra Details
                </label>
                <textarea
                  name="notes"
                  rows={3}
                  value={form.notes}
                  onChange={handleChange}
                  placeholder="Color theme, flower choice, or fabrication size..."
                  className="w-full px-4 py-2.5 rounded-xl border border-gold/30 bg-ivory/40 focus:outline-none focus:ring-2 focus:ring-gold text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-maroon text-gold-light font-bold text-sm hover:bg-maroon-light transition-colors shadow-md"
              >
                <Send className="w-4 h-4" />
                Send Inquiry on WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
