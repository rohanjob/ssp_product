"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, Phone, Mail, MessageCircle, Camera, Video } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed w-full z-50 transition-all duration-500 ease-in-out ${scrolled ? "bg-[#0A0A0A]/95 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.5)] border-b border-[#D4AF37]/20 py-3" : "bg-gradient-to-b from-[#0A0A0A]/90 to-transparent py-5"}`}>
      {/* Top Bar Removed */}

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-2xl font-serif font-bold text-white tracking-wider flex items-center">
            <span className="text-[#D4AF37] mr-1">SSP</span>
            <span className="font-light">Products</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex space-x-10 items-center">
            {[
              { name: "Home", href: "/" },
              { name: "About Us", href: "#about-us" },
              { name: "Solutions", href: "#products" },
              { name: "Contact Us", href: "#contact" }
            ].map((item) => (
              <Link 
                key={item.name} 
                href={item.href}
                className="text-[#CCCCCC] hover:text-[#D4AF37] text-sm tracking-widest uppercase font-medium transition-colors relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#D4AF37] transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
            <Link 
              href="#demo"
              className="px-7 py-2.5 bg-transparent text-[#D4AF37] border border-[#D4AF37] rounded-sm font-bold hover:bg-[#D4AF37] hover:text-[#0A0A0A] transition-all duration-500 shadow-[0_0_15px_rgba(212,175,55,0.1)] hover:shadow-[0_0_25px_rgba(212,175,55,0.3)] tracking-wider uppercase text-xs"
            >
              Book Demo
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden text-[#D4AF37] hover:text-[#FFD700] transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden absolute top-full left-0 w-full bg-[#111111] border-b border-[#D4AF37]/20 shadow-2xl py-6 px-6 flex flex-col space-y-6"
        >
          {[
            { name: "Home", href: "/" },
            { name: "About Us", href: "#about-us" },
            { name: "Solutions", href: "#products" },
            { name: "Contact Us", href: "#contact" }
          ].map((item) => (
            <Link 
              key={item.name} 
              href={item.href}
              className="text-[#FFFFFF] font-serif text-lg py-2 border-b border-[#D4AF37]/10 hover:text-[#D4AF37] transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          <Link 
            href="#demo"
            className="text-center px-6 py-3 bg-[#D4AF37] text-[#0A0A0A] rounded-sm font-bold mt-4 tracking-wider uppercase"
            onClick={() => setIsOpen(false)}
          >
            Book Demo
          </Link>
        </motion.div>
      )}
    </header>
  );
}
