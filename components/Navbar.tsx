import React from 'react';
import { Language, Content } from '../types';
import BrandLogo from './BrandLogo';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  content: Content;
}

const Navbar: React.FC<NavbarProps> = ({ lang, setLang, content }) => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 transition-all duration-300">
      {/* Upper Language Switcher (Matches top-right position in image) */}
      <div className="bg-black/40 backdrop-blur-md px-6 md:px-12 py-2">
        <div className="max-w-7xl mx-auto flex justify-end">
          <button 
            onClick={() => setLang(lang === 'KR' ? 'EN' : 'KR')}
            className="group flex items-center space-x-2 text-[10px] font-bold text-gray-400 hover:text-white transition-colors uppercase tracking-widest"
          >
            {lang === 'KR' ? (
              <>
                <img src="https://flagcdn.com/w20/us.png" srcSet="https://flagcdn.com/w40/us.png 2x" width="16" alt="English" className="opacity-70 group-hover:opacity-100" />
                <span>ENG</span>
              </>
            ) : (
              <>
                <img src="https://flagcdn.com/w20/kr.png" srcSet="https://flagcdn.com/w40/kr.png 2x" width="16" alt="Korean" className="opacity-70 group-hover:opacity-100" />
                <span>KOR</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="glass border-b border-white/5 px-6 py-4 md:px-12">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div 
            className="cursor-pointer transition-transform hover:scale-105 active:scale-95 shrink-0" 
            onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
          >
            <BrandLogo size="md" />
          </div>

          {/* Central Menu Items with Separators */}
          <div className="hidden lg:flex items-center text-[13px] font-bold text-white/90">
            <a href="#tech" className="px-6 hover:text-[#800000] transition-colors">{content.nav.manufacturing}</a>
            <span className="text-white/20 font-light">|</span>
            <a href="#products" className="px-6 hover:text-[#800000] transition-colors">{content.nav.business}</a>
            <span className="text-white/20 font-light">|</span>
            <a href="#about" className="px-6 hover:text-[#800000] transition-colors">{content.nav.about}</a>
            <span className="text-white/20 font-light">|</span>
            <a href="#contact" className="px-6 hover:text-[#800000] transition-colors">{content.nav.careers}</a>
            <span className="text-white/20 font-light">|</span>
            <a href="#vision" className="px-6 hover:text-[#800000] transition-colors">{content.nav.ir}</a>
            <span className="text-white/20 font-light">|</span>
            <a href="#contact" className="px-6 hover:text-[#800000] transition-colors">{content.nav.contact}</a>
          </div>

          {/* Mobile Placeholder / Brand Suffix */}
          <div className="lg:hidden">
            <BrandLogo size="sm" />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;