"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Activity, HeartPulse } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative pt-24 pb-16 lg:pt-28 lg:pb-20 overflow-hidden min-h-[85vh] flex items-center bg-[#0A0A0A]">
      {/* Background luxury illumination */}
      <div className="absolute top-0 right-0 -mr-40 -mt-40 w-[800px] h-[800px] rounded-full bg-[#D4AF37]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-[600px] h-[600px] rounded-full bg-[#D4AF37]/10 blur-[100px] pointer-events-none" />
      
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-12 xl:px-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center px-5 py-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/5 text-[#D4AF37] font-medium tracking-widest uppercase text-xs mb-8 shadow-[0_0_15px_rgba(212,175,55,0.05)]">
              <span className="flex h-1.5 w-1.5 rounded-full bg-[#D4AF37] mr-3 animate-pulse"></span>
              Advanced Wound Care
            </div>
            <h1 className="text-5xl lg:text-7xl font-serif font-bold text-white leading-tight tracking-tight mb-6 drop-shadow-lg">
              Accelerate Healing. <br/>
              <span className="font-serif italic font-light gold-gradient-text pr-2 drop-shadow-xl">
                Enhance Outcomes.
              </span>
            </h1>
            <p className="text-lg lg:text-xl text-[#CCCCCC] mb-10 leading-relaxed max-w-lg font-light">
              Delivering advanced wound care dressings and sprays trusted by healthcare professionals to ensure faster healing and better outcomes.
            </p>
            
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 mb-12">
              <Link href="#products" className="inline-flex justify-center items-center px-8 py-4 bg-[#0A0A0A] text-[#D4AF37] border border-[#D4AF37] font-bold text-sm tracking-wider uppercase hover:bg-[#D4AF37] hover:text-[#0A0A0A] hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] transition-all duration-500 transform hover:-translate-y-0.5 rounded-sm">
                View Products <ArrowRight className="ml-3 w-4 h-4" />
              </Link>
              <Link href="#contact" className="inline-flex justify-center items-center px-8 py-4 bg-transparent text-white border border-[#D4AF37]/40 font-bold text-sm tracking-wider uppercase hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all duration-500 rounded-sm">
                Contact Us
              </Link>
            </div>
            
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            {/* Main visual for Hero */}
            <div className="relative overflow-hidden shadow-2xl border border-[#D4AF37]/30 bg-[#111111] p-1 h-[600px] lg:h-[650px] w-full flex items-center justify-center rounded-sm gold-glow-hover transition-all duration-700 group">
               <div className="absolute inset-0 bg-[#0A0A0A] z-0"></div>
               <div className="relative z-10 w-full h-full text-center overflow-hidden rounded-sm">
                  <div className="w-64 h-64 mx-auto bg-[#D4AF37]/20 rounded-full blur-3xl absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse-slow"></div>
                  <img src="/asd.png" alt="Medical Hero" className="w-full h-full object-cover absolute inset-0 z-0 opacity-80 group-hover:opacity-100 transition-opacity duration-700 mix-blend-luminosity" />
                  
                  {/* Subtle vignette */}
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-transparent to-[#0A0A0A] opacity-90"></div>
               </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
