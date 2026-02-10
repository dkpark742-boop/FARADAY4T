
import React from 'react';
import { Content } from '../types';
import { Award, Microscope, Wind } from 'lucide-react';

interface TechQualityProps {
  content: Content;
}

const TechQuality: React.FC<TechQualityProps> = ({ content }) => {
  const certifications = [
    { title: "ISO 9001", subtitle: "Quality Management" },
    { title: "ISO 14001", subtitle: "Environmental Management" },
    { title: "SEMI S2/S8", subtitle: "Safety Certification" },
    { title: "Class 1", subtitle: "Cleanroom Standard" }
  ];

  return (
    <section id="tech" className="py-24 px-6 md:px-12 bg-[#050505]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3">
            <h2 className="text-[#800000] font-bold text-sm tracking-widest uppercase mb-4">
              Quality First
            </h2>
            <h3 className="text-4xl font-montserrat font-bold mb-8">
              Reliability Without Compromise
            </h3>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <Microscope className="text-[#800000] mt-1" />
                <div>
                  <h4 className="font-bold mb-1">Advanced Inspection</h4>
                  <p className="text-sm text-gray-400 font-light">Nano-level precision measurement systems ensuring perfection in every unit.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Wind className="text-[#800000] mt-1" />
                <div>
                  <h4 className="font-bold mb-1">Air-Flow Optimization</h4>
                  <p className="text-sm text-gray-400 font-light">CFD-based air flow simulation for maintaining ultra-clean environments.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-2/3 grid grid-cols-2 md:grid-cols-4 gap-4">
            {certifications.map((cert, idx) => (
              <div key={idx} className="glass p-8 flex flex-col items-center justify-center text-center rounded-2xl border border-white/5 hover:bg-[#800000]/5 hover:border-[#800000]/30 transition-all group">
                <Award size={32} className="text-[#800000] mb-4 group-hover:scale-110 transition-transform" />
                <h5 className="text-xl font-bold mb-2 font-montserrat">{cert.title}</h5>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">{cert.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechQuality;