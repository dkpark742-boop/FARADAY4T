
import React from 'react';
import { Content } from '../types';
import { Send, MapPin, Mail, Phone, Printer } from 'lucide-react';

interface ContactProps {
  content: Content;
}

const Contact: React.FC<ContactProps> = ({ content }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your interest. We will contact you shortly.');
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-12 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-[#800000] font-bold text-sm tracking-widest uppercase mb-4">
              Connect With Us
            </h2>
            <h3 className="text-4xl md:text-5xl font-montserrat font-bold mb-12">
              {content.contact.title}
            </h3>
            
            <div className="space-y-6">
              <div className="flex items-center space-x-6 glass p-6 rounded-2xl border-l-4 border-l-[#800000]">
                <MapPin className="text-[#800000] shrink-0" />
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-widest mb-1 font-bold">Global Headquarters</p>
                  <p className="text-white font-medium">{content.contact.address}</p>
                </div>
              </div>
              <div className="flex items-center space-x-6 glass p-6 rounded-2xl border-l-4 border-l-[#800000]">
                <Mail className="text-[#800000] shrink-0" />
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-widest mb-1 font-bold">Email Inquiry</p>
                  <p className="text-white font-medium">{content.contact.email}</p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center space-x-6 glass p-6 rounded-2xl border-l-4 border-l-[#800000]">
                  <Phone className="text-[#800000] shrink-0" size={20} />
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-1 font-bold">Phone</p>
                    <p className="text-white font-medium">{content.contact.phone}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-6 glass p-6 rounded-2xl border-l-4 border-l-[#800000]">
                  <Printer className="text-[#800000] shrink-0" size={20} />
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-1 font-bold">Fax</p>
                    <p className="text-white font-medium">{content.contact.fax}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="glass p-10 rounded-3xl border border-white/10">
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">{content.contact.name}</label>
                <input 
                  type="text" 
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-[#800000] transition-colors text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">{content.contact.email}</label>
                <input 
                  type="email" 
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-[#800000] transition-colors text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">{content.contact.message}</label>
                <textarea 
                  rows={4} 
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-[#800000] transition-colors resize-none text-white"
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full bg-[#800000] hover:bg-[#600000] text-white py-4 rounded-lg font-bold tracking-widest flex items-center justify-center space-x-2 transition-all glow-red uppercase"
              >
                <span>{content.contact.submit}</span>
                <Send size={18} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;