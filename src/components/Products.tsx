"use client";

import { motion } from "framer-motion";
import { Droplet, SprayCan as Spray, Activity, ArrowRight } from "lucide-react";

export default function Products() {
  const products = [
    {
      title: "Plus Moist",
      subtitle: "Wound Care Dressing",
      desc: "A clinically advanced dressing designed to create a moist healing environment, helping wounds heal faster while reducing pain and scarring.",
      icon: <Droplet className="w-8 h-8 text-[#D4AF37]" />
    },
    {
      title: "Microdacyn",
      subtitle: "Wound Care Spray",
      desc: "An innovative wound cleansing solution that supports faster healing by reducing bacterial contamination and inflammation—safe, effective, and easy to use.",
      icon: <Spray className="w-8 h-8 text-[#D4AF37]" />
    },
    {
      title: "Hydrocell",
      subtitle: "Hydroactive Dressing",
      desc: "A hydroactive dressing designed to maintain moisture balance, enhance tissue regeneration, and provide long-lasting protection for chronic wounds.",
      icon: <Activity className="w-8 h-8 text-[#D4AF37]" />
    }
  ];

  return (
    <section id="products" className="py-24 lg:py-32 bg-[#0A0A0A] relative">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-[0.03] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="flex items-center justify-center mb-6">
            <div className="h-px w-8 bg-[#D4AF37]/50"></div>
            <span className="text-[#D4AF37] font-bold tracking-widest uppercase text-xs mx-4">Our Portfolio</span>
            <div className="h-px w-8 bg-[#D4AF37]/50"></div>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-white mb-6">
            Advanced <span className="font-serif italic font-light gold-gradient-text">Healing Products</span>
          </h2>
          <p className="text-lg text-[#CCCCCC] font-light max-w-2xl mx-auto">
            Innovative wound healing dressings and sprays designed to accelerate recovery, reduce infection risk, and improve patient comfort.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.15, ease: "easeOut" }}
              className="bg-[#111111] border border-[#D4AF37]/20 p-10 hover:border-[#D4AF37]/60 hover:-translate-y-2 transition-all duration-500 group relative overflow-hidden rounded-sm flex flex-col h-full shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:shadow-[0_20px_40px_rgba(212,175,55,0.15)]"
            >
              {/* Shimmer effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#D4AF37]/0 via-[#D4AF37]/10 to-[#D4AF37]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
              
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/5 rounded-bl-[100px] -z-10 group-hover:bg-[#D4AF37]/10 transition-colors duration-500"></div>
              
              <div className="w-16 h-16 bg-[#0A0A0A] border border-[#D4AF37]/40 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500 rounded-sm shadow-[0_0_15px_rgba(212,175,55,0.1)]">
                {product.icon}
              </div>
              
              <div className="mb-2">
                <span className="text-[#D4AF37] text-xs tracking-widest uppercase font-bold">{product.subtitle}</span>
              </div>
              <h3 className="text-2xl font-serif font-bold text-white mb-5 group-hover:text-[#D4AF37] transition-colors duration-300">
                {product.title}
              </h3>
              
              <p className="text-[#CCCCCC] font-light leading-relaxed mb-10 flex-grow">
                {product.desc}
              </p>
              
              <div className="mt-auto">
                <a href="#" className="inline-flex items-center text-white text-sm tracking-widest uppercase font-medium group-hover:text-[#D4AF37] transition-colors">
                  Know More 
                  <span className="ml-3 w-8 h-px bg-white group-hover:bg-[#D4AF37] transition-colors relative flex items-center justify-end">
                    <ArrowRight className="absolute -right-1 w-3 h-3" />
                  </span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-20 text-center">
          <a href="#" className="inline-flex items-center justify-center px-10 py-4 bg-transparent border border-[#D4AF37] text-[#D4AF37] font-bold tracking-widest uppercase text-sm hover:bg-[#D4AF37] hover:text-[#0A0A0A] transition-all duration-500 rounded-sm shadow-[0_0_20px_rgba(212,175,55,0.1)] hover:shadow-[0_0_30px_rgba(212,175,55,0.4)]">
            Explore Full Range
          </a>
        </div>
        
      </div>
    </section>
  );
}
