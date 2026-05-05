"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  return (
    <section id="about-us" className="py-24 lg:py-32 bg-[#111111] relative border-t border-[#D4AF37]/20">
      {/* Decorative vertical lines */}
      <div className="absolute left-1/4 top-0 bottom-0 w-px bg-[#D4AF37]/5 hidden lg:block"></div>
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[#D4AF37]/5 hidden lg:block"></div>
      <div className="absolute left-3/4 top-0 bottom-0 w-px bg-[#D4AF37]/5 hidden lg:block"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative p-2 bg-[#0A0A0A] border border-[#D4AF37]/30 shadow-[0_20px_50px_rgba(0,0,0,0.8)] group rounded-sm">
              <div className="absolute -inset-1 bg-gradient-to-r from-[#C9A646] to-[#D4AF37] opacity-20 blur-lg group-hover:opacity-40 transition-opacity duration-700"></div>
              <div className="relative overflow-hidden rounded-sm">
                <img 
                  src="/asw.png" 
                  alt="Scientists in lab" 
                  className="w-full h-[600px] object-cover mix-blend-luminosity opacity-70 group-hover:scale-105 group-hover:opacity-90 transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/50 to-transparent"></div>
                <div className="absolute bottom-10 left-10 right-10">
                  <div className="w-12 h-1 bg-[#D4AF37] mb-6 shadow-[0_0_10px_#D4AF37]"></div>
                  <h3 className="text-3xl font-serif font-bold text-white mb-3">Committed to Quality</h3>
                  <p className="text-[#CCCCCC] font-light tracking-wide">Delivering excellence in every product we manufacture and distribute.</p>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          >
            <div className="mb-8 flex items-center">
              <div className="h-px w-12 bg-[#D4AF37] mr-4 shadow-[0_0_10px_#D4AF37]"></div>
              <span className="text-[#D4AF37] font-bold tracking-widest uppercase text-xs">About Us</span>
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-serif font-bold text-white mb-8 leading-[1.15]">
              Redefining Wound Care with <br/>
              <span className="font-serif italic font-light gold-gradient-text">Advanced Solutions</span>
            </h2>
            
            <p className="text-lg text-[#CCCCCC] mb-6 leading-relaxed font-light">
              At SSP Products, we are committed to redefining wound care with advanced, clinically proven solutions. Our portfolio includes innovative wound healing dressings and sprays designed to accelerate recovery, reduce infection risk, and improve patient comfort.
            </p>
            <p className="text-lg text-[#CCCCCC] mb-10 leading-relaxed font-light">
              With products like Microdacyn, Hydrocell, Ionic Silver, and Plus Moist Dressings, we provide healthcare professionals with trusted options to manage wounds effectively—ensuring faster healing and better outcomes.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
              {[
                "Scientifically Proven",
                "Trusted Expertise",
                "Focused on Healing",
                "Serving Providers"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center space-x-4">
                  <div className="w-6 h-6 rounded-full border border-[#D4AF37]/80 flex items-center justify-center flex-shrink-0 shadow-[0_0_10px_rgba(212,175,55,0.3)]">
                    <CheckCircle2 className="text-[#D4AF37] w-4 h-4" />
                  </div>
                  <span className="text-[#FFFFFF] tracking-wide text-sm uppercase">{item}</span>
                </div>
              ))}
            </div>
            
            <a href="#products" className="inline-flex items-center group">
              <span className="text-[#D4AF37] font-bold tracking-wider uppercase text-sm border-b border-transparent group-hover:border-[#D4AF37] transition-colors pb-1">
                Discover More
              </span>
              <span className="ml-4 w-10 h-px bg-[#D4AF37] group-hover:w-16 transition-all duration-300"></span>
            </a>
            
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
