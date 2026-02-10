
import React from 'react';
import { Content } from '../types';
import { Layers, Workflow } from 'lucide-react';

interface ProductsProps {
  content: Content;
}

const Products: React.FC<ProductsProps> = ({ content }) => {
  return (
    <section id="products" className="py-24 px-6 md:px-12 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-[#800000] font-bold text-sm tracking-widest uppercase mb-4">
            {content.products.title}
          </h2>
          <h3 className="text-4xl md:text-5xl font-montserrat font-bold">
            Mastering the Flow of Wafers
          </h3>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* LPM Product Card */}
          <div className="group relative overflow-hidden rounded-3xl glass p-1 border border-white/5 hover:border-[#800000]/40 transition-all duration-500">
            <div className="relative h-[400px] overflow-hidden rounded-2xl">
              <img 
                src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800" 
                alt="LPM Machine" 
                className="w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
              <div className="absolute bottom-10 left-10 right-10">
                <div className="flex items-center space-x-3 text-[#800000] mb-4">
                  <Layers size={24} />
                  <span className="text-xs font-bold tracking-[0.2em] uppercase">High Precision</span>
                </div>
                <h4 className="text-3xl font-montserrat font-bold mb-4">{content.products.lpmTitle}</h4>
                <p className="text-gray-400 leading-relaxed max-w-md group-hover:text-gray-200 transition-colors">
                  {content.products.lpmDesc}
                </p>
              </div>
            </div>
          </div>

          {/* EFEM Product Card */}
          <div className="group relative overflow-hidden rounded-3xl glass p-1 border border-white/5 hover:border-[#800000]/40 transition-all duration-500">
            <div className="relative h-[400px] overflow-hidden rounded-2xl">
              <img 
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800" 
                alt="EFEM Machine" 
                className="w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
              <div className="absolute bottom-10 left-10 right-10">
                <div className="flex items-center space-x-3 text-[#800000] mb-4">
                  <Workflow size={24} />
                  <span className="text-xs font-bold tracking-[0.2em] uppercase">Smart Logistics</span>
                </div>
                <h4 className="text-3xl font-montserrat font-bold mb-4">{content.products.efemTitle}</h4>
                <p className="text-gray-400 leading-relaxed max-w-md group-hover:text-gray-200 transition-colors">
                  {content.products.efemDesc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;