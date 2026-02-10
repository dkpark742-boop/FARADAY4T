
import React from 'react';
import { Content } from '../types';
import BrandLogo from './BrandLogo';
import { ExternalLink, Globe, Factory, Building2, Target } from 'lucide-react';

interface HeroProps {
  content: Content;
}

const Hero: React.FC<HeroProps> = ({ content }) => {
  return (
    <section className="relative min-h-screen w-full flex flex-col lg:flex-row overflow-hidden bg-[#000000]">
      {/* LEFT PANEL: FARADAY4T MAIN HERO */}
      <div className="relative w-full lg:w-[65%] min-h-[70vh] lg:min-h-screen flex items-center justify-center bg-grid border-r border-white/5">
        {/* Glow Effect */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-[#800000] rounded-full filter blur-[180px] opacity-10"></div>
        </div>

        <div className="relative z-10 text-center px-8 flex flex-col items-center">
          <p className="text-[#800000] font-bold tracking-[0.4em] uppercase mb-10 animate-fade-in text-xs md:text-sm">
            {content.hero.intro}
          </p>
          
          <BrandLogo size="xl" className="mb-12" />

          <h1 className="text-3xl md:text-5xl lg:text-5xl font-montserrat font-bold mb-8 leading-snug tracking-tight text-white max-w-3xl">
            {content.hero.slogan}
          </h1>
          
          <div className="w-20 h-1 bg-[#800000] mb-14 shadow-[0_0_15px_rgba(128,0,0,1)]"></div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <button className="min-w-[200px] bg-[#800000] hover:bg-[#a00000] text-white px-8 py-4 rounded-none font-bold tracking-[0.2em] transition-all duration-300 hover:scale-105 glow-red uppercase text-xs border border-[#800000]">
              EXPLORE TECH
            </button>
            <button className="min-w-[200px] bg-transparent hover:bg-white hover:text-black text-white px-8 py-4 rounded-none font-bold tracking-[0.2em] border border-white/20 hover:border-white transition-all uppercase text-xs">
              SOLUTIONS
            </button>
          </div>
          
          <div className="mt-12 opacity-40">
            <span className="text-[10px] uppercase tracking-[0.5em] text-gray-500 font-bold">Scroll to explore</span>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: GROUP AFFILIATES */}
      <div className="w-full lg:w-[35%] flex flex-col">
        
        {/* SEOJIN SYSTEM PANEL (Top) */}
        <a 
          href="https://www.seojinsystem.net/main/en/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="relative flex-1 group overflow-hidden border-b border-white/5 transition-all duration-500 hover:z-10"
        >
          {/* Background Image - Tech/Manufacturing vibe */}
          <div className="absolute inset-0 bg-[#0a0a0a]">
            <img 
              src="https://images.unsplash.com/photo-1565514020179-026b92b84bb6?auto=format&fit=crop&q=80&w=1000" 
              className="w-full h-full object-cover opacity-20 grayscale group-hover:grayscale-0 group-hover:scale-105 group-hover:opacity-40 transition-all duration-1000"
              alt="Seojin Manufacturing"
            />
            {/* Red overlay tint like in the image */}
            <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-[#800000]/10"></div>
          </div>

          <div className="relative z-10 p-8 h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-[2px] bg-[#800000]"></div>
                <span className="text-[10px] text-gray-400 font-black uppercase tracking-[0.3em]">Parent Company</span>
              </div>
              <h2 className="text-2xl font-montserrat font-extrabold tracking-tight text-white mb-2 flex items-center">
                SEOJIN SYSTEM
                <ExternalLink size={14} className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity text-[#800000]" />
              </h2>
              <p className="text-[10px] text-gray-500 tracking-[0.1em] leading-relaxed max-w-[280px]">
                Global Leader in Precision Manufacturing and Network Infrastructure.
              </p>
            </div>

            <div className="flex items-end justify-between">
              <div className="flex space-x-6">
                <div className="flex flex-col items-center">
                   <Globe size={24} className="text-gray-600 mb-2" />
                   <span className="text-[8px] uppercase tracking-widest text-gray-500">Global Network</span>
                </div>
                <div className="flex flex-col items-center">
                   <Factory size={24} className="text-gray-600 mb-2" />
                   <span className="text-[8px] uppercase tracking-widest text-gray-500">Infrastructure</span>
                </div>
              </div>
              <div className="bg-[#800000]/10 border border-[#800000]/30 px-4 py-2 text-[9px] font-bold tracking-widest text-[#800000] group-hover:bg-[#800000] group-hover:text-white transition-all">
                VISIT WEBSITE
              </div>
            </div>
          </div>
        </a>

        {/* TEXON PANEL (Bottom) */}
        <a 
          href="https://www.texon.co.kr/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="relative flex-1 group overflow-hidden transition-all duration-500"
        >
          {/* Background Image - Modern Architecture vibe */}
          <div className="absolute inset-0 bg-[#050505]">
            <img 
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000" 
              className="w-full h-full object-cover opacity-20 grayscale group-hover:grayscale-0 group-hover:scale-105 group-hover:opacity-40 transition-all duration-1000"
              alt="Texon Affiliate"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20"></div>
          </div>

          <div className="relative z-10 p-8 h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-[2px] bg-blue-900"></div>
                <span className="text-[10px] text-gray-400 font-black uppercase tracking-[0.3em]">Group Affiliate</span>
              </div>
              <h2 className="text-2xl font-montserrat font-extrabold tracking-tight text-white mb-2 flex items-center">
                TEXON
                <ExternalLink size={14} className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity text-blue-500" />
              </h2>
              <p className="text-[10px] text-gray-500 tracking-[0.1em] leading-relaxed max-w-[280px]">
                Excellence in Precision Engineering and Technology Integration.
              </p>
            </div>

            <div className="flex items-end justify-between">
              <div className="flex space-x-6">
                <div className="flex flex-col items-center">
                   <Building2 size={24} className="text-gray-600 mb-2" />
                   <span className="text-[8px] uppercase tracking-widest text-gray-500">Corporate HQ</span>
                </div>
                <div className="flex flex-col items-center">
                   <Target size={24} className="text-gray-600 mb-2" />
                   <span className="text-[8px] uppercase tracking-widest text-gray-500">Strategic Tech</span>
                </div>
              </div>
              <div className="bg-white/5 border border-white/10 px-4 py-2 text-[9px] font-bold tracking-widest text-gray-300 group-hover:bg-white group-hover:text-black transition-all">
                VISIT WEBSITE
              </div>
            </div>
          </div>
        </a>

      </div>
    </section>
  );
};

export default Hero;
