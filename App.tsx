import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import TechQuality from './components/TechQuality';
import Contact from './components/Contact';
import BrandLogo from './components/BrandLogo';
import { Language } from './types';
import { UI_STRINGS } from './constants';

function App() {
  const [lang, setLang] = useState<Language>('KR');
  const content = UI_STRINGS[lang];

  return (
    <div className="min-h-screen">
      <Navbar lang={lang} setLang={setLang} content={content} />
      
      <main>
        <Hero content={content} />
        <About content={content} />
        
        {/* Parallax Quote Break */}
        <section id="vision" className="relative py-48 overflow-hidden bg-fixed bg-cover bg-center" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=2048)' }}>
          <div className="absolute inset-0 bg-black/90 backdrop-blur-sm"></div>
          <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
             <div className="w-16 h-[1px] bg-[#800000] mx-auto mb-10"></div>
            <h2 className="text-3xl md:text-5xl font-montserrat font-bold italic text-glow tracking-tight leading-snug">
              "{content.vision.desc}"
            </h2>
             <div className="w-16 h-[1px] bg-[#800000] mx-auto mt-10"></div>
          </div>
        </section>

        <Products content={content} />
        <TechQuality content={content} />
        <Contact content={content} />
      </main>

      <footer className="py-24 border-t border-white/5 bg-[#050505] px-6">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <BrandLogo size="lg" className="mb-12" />
          
          <div className="w-full h-[1px] bg-white/5 mb-12"></div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 w-full max-w-5xl mb-16 text-center md:text-left">
             <div className="flex flex-col space-y-4">
                <h5 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#800000]">Navigation</h5>
                <a href="#about" className="text-gray-500 hover:text-white text-xs transition-colors">{content.nav.about}</a>
                <a href="#products" className="text-gray-500 hover:text-white text-xs transition-colors">{content.nav.business}</a>
                <a href="#tech" className="text-gray-500 hover:text-white text-xs transition-colors">{content.nav.manufacturing}</a>
             </div>
             <div className="flex flex-col space-y-4">
                <h5 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#800000]">Legal</h5>
                <a href="#" className="text-gray-500 hover:text-white text-xs transition-colors">Privacy Policy</a>
                <a href="#" className="text-gray-500 hover:text-white text-xs transition-colors">Terms of Service</a>
                <a href="#" className="text-gray-500 hover:text-white text-xs transition-colors">Cookies Settings</a>
             </div>
             <div className="flex flex-col space-y-4">
                <h5 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#800000]">Social</h5>
                <a href="#" className="text-gray-500 hover:text-white text-xs transition-colors">LinkedIn</a>
                <a href="#" className="text-gray-500 hover:text-white text-xs transition-colors">YouTube</a>
                <a href="#" className="text-gray-500 hover:text-white text-xs transition-colors">Twitter (X)</a>
             </div>
             <div className="flex flex-col space-y-4">
                <h5 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#800000]">Contact</h5>
                <a href="#contact" className="text-gray-500 hover:text-white text-xs transition-colors">Inquiry</a>
                <a href="#" className="text-gray-500 hover:text-white text-xs transition-colors">Global Network</a>
                <a href="#" className="text-gray-500 hover:text-white text-xs transition-colors">Support</a>
             </div>
          </div>

          <p className="text-gray-600 text-[9px] tracking-[0.4em] uppercase font-bold">
            © 2024 FARADAY4T INC. ALL RIGHTS RESERVED. BEYOND PRECISION.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;