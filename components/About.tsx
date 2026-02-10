import React from 'react';
import { Content } from '../types';
import { Shield, Cpu, Target, Zap } from 'lucide-react';
import LogoIcon from './LogoIcon';

interface AboutProps {
  content: Content;
}

const About: React.FC<AboutProps> = ({ content }) => {
  const icons = [<Cpu />, <Target />, <Shield />, <Zap />];

  return (
    <section id="about" className="py-32 px-6 md:px-12 bg-[#0A0A0A] bg-grid">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <div>
            <div className="flex flex-col space-y-8 mb-12">
              <div className="inline-block self-start px-4 py-1 glass border border-[#800000]/30 rounded-[2px]">
                <span className="text-[#800000] font-bold text-[10px] tracking-[0.3em] uppercase">
                  {content.about.title}
                </span>
              </div>
            </div>

            <h3 className="text-4xl md:text-5xl lg:text-6xl font-montserrat font-bold mb-8 leading-tight">
              {content.about.philosophy}
            </h3>
            <p className="text-gray-400 text-lg leading-relaxed mb-12 max-w-xl font-light">
              {content.about.philosophyDesc}
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {content.about.coreValues.map((value, idx) => (
                <div key={idx} className="flex items-center space-x-4 text-white/80 group">
                  <div className="p-3 glass rounded-sm group-hover:bg-[#800000]/20 group-hover:text-[#800000] transition-all duration-300 border border-white/5">
                    {React.cloneElement(icons[idx % icons.length] as React.ReactElement, { size: 22 })}
                  </div>
                  <span className="font-bold tracking-widest text-sm uppercase">{value}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-[4/5] glass rounded-[4px] overflow-hidden p-8 border border-white/5 relative shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200" 
                alt="Semiconductor Tech" 
                className="w-full h-full object-cover rounded-sm opacity-40 grayscale hover:grayscale-0 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#000] via-black/20 to-transparent"></div>
              
              {/* Massive 4T Icon Background */}
              <div className="absolute bottom-10 right-10 opacity-30 group">
                 <LogoIcon size={80} className="grayscale brightness-150 transition-all group-hover:scale-110" />
              </div>
            </div>
            
            {/* Abstract Tech Lines */}
            <div className="absolute -top-10 -left-10 w-40 h-40 glass border border-[#800000]/10 -z-10 rotate-12"></div>
            <div className="absolute -bottom-5 -right-5 w-32 h-32 bg-[#800000]/10 blur-3xl rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;