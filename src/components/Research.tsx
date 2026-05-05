"use client";

import { motion } from "framer-motion";
import { Microscope, Shield, Dna } from "lucide-react";

export default function Research() {
  const researchItems = [
    {
      title: "Latest Virus Research",
      desc: "Comprehensive studies focusing on viral mitigation and cellular response to advanced treatments.",
      icon: <Microscope className="w-8 h-8 text-[#0A0A0A]" />
    },
    {
      title: "Vaccine Development",
      desc: "Accelerated developmental pathways integrating modern bio-molecular frameworks.",
      icon: <Shield className="w-8 h-8 text-[#0A0A0A]" />
    },
    {
      title: "Regenerative Medicine",
      desc: "Pioneering techniques in tissue regeneration and advanced cellular therapeutics.",
      icon: <Dna className="w-8 h-8 text-[#0A0A0A]" />
    }
  ];

  return (
    <section className="py-24 lg:py-32 bg-[#111111] text-white relative border-t border-[#D4AF37]/20">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="flex items-center justify-center mb-6">
            <div className="h-px w-8 bg-[#D4AF37]/50"></div>
            <span className="text-[#D4AF37] font-bold tracking-widest uppercase text-xs mx-4">Science & Innovation</span>
            <div className="h-px w-8 bg-[#D4AF37]/50"></div>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-serif font-bold mb-6">
            The <span className="font-serif italic font-light gold-gradient-text">Research</span> We Conduct
          </h2>
          <p className="text-lg text-[#CCCCCC] font-light max-w-2xl mx-auto">
            Backed by global research and clinical studies, our commitment to scientific excellence drives every innovation.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {researchItems.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.15, ease: "easeOut" }}
              className="bg-[#0A0A0A] border border-[#D4AF37]/20 p-10 hover:border-[#D4AF37]/50 hover:-translate-y-2 transition-all duration-500 group rounded-sm shadow-[0_10px_30px_rgba(0,0,0,0.8)] hover:shadow-[0_20px_40px_rgba(212,175,55,0.1)]"
            >
              <div className="w-16 h-16 bg-[#D4AF37] flex items-center justify-center mb-8 group-hover:scale-105 transition-transform duration-500 rounded-sm shadow-[0_0_20px_rgba(212,175,55,0.4)]">
                {item.icon}
              </div>
              
              <h3 className="text-xl font-serif font-bold mb-4 group-hover:text-[#D4AF37] transition-colors duration-300">
                {item.title}
              </h3>
              
              <p className="text-[#CCCCCC] font-light mb-8 leading-relaxed">
                {item.desc}
              </p>
              
              <a href="#" className="inline-flex items-center text-[#D4AF37] text-xs tracking-widest uppercase font-bold group-hover:text-[#FFD700] transition-colors">
                Read Abstract 
                <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">→</span>
              </a>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
