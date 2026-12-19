import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Packages from './components/Packages';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Services />
        <Gallery />
        <Packages />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
