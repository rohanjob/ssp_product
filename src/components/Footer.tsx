import { Phone, Mail, MapPin, MessageCircle, Camera, Video } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#0A0A0A] text-white pt-24 pb-10 border-t border-[#D4AF37]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-16">
          
          {/* Brand & About */}
          <div>
            <Link href="/" className="text-2xl font-serif font-bold text-white tracking-wider mb-8 inline-block flex items-center">
              <span className="text-[#D4AF37] mr-1">SSP</span>
              <span className="font-light">Products</span>
            </Link>
            <p className="text-[#CCCCCC] mb-8 leading-relaxed font-light">
              Providing premium, advanced wound care solutions. Trusted by elite healthcare professionals for uncompromising quality and faster healing outcomes.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 border border-[#D4AF37]/30 bg-[#111111] flex items-center justify-center text-[#CCCCCC] hover:bg-[#D4AF37] hover:text-[#0A0A0A] hover:border-[#D4AF37] transition-all duration-300 rounded-sm"><MessageCircle className="w-4 h-4" /></a>
              <a href="#" className="w-10 h-10 border border-[#D4AF37]/30 bg-[#111111] flex items-center justify-center text-[#CCCCCC] hover:bg-[#D4AF37] hover:text-[#0A0A0A] hover:border-[#D4AF37] transition-all duration-300 rounded-sm"><Camera className="w-4 h-4" /></a>
              <a href="#" className="w-10 h-10 border border-[#D4AF37]/30 bg-[#111111] flex items-center justify-center text-[#CCCCCC] hover:bg-[#D4AF37] hover:text-[#0A0A0A] hover:border-[#D4AF37] transition-all duration-300 rounded-sm"><Video className="w-4 h-4" /></a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold tracking-widest uppercase text-[#D4AF37] mb-8">Quick Links</h4>
            <ul className="space-y-4">
              {["About Us", "Our Portfolio", "Clinical Studies", "Contact Concierge"].map((link) => (
                <li key={link}>
                  <Link href="#" className="text-[#CCCCCC] hover:text-[#FFFFFF] transition-colors flex items-center group text-sm">
                    <span className="w-0 h-px bg-[#D4AF37] mr-0 group-hover:w-4 group-hover:mr-3 transition-all duration-300"></span> 
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Products */}
          <div>
            <h4 className="text-sm font-bold tracking-widest uppercase text-[#D4AF37] mb-8">Premium Portfolio</h4>
            <ul className="space-y-4">
              {["Microdacyn Solution", "Plus Moist Range", "Ionic Silver Matrix", "Hydrocell Advanced"].map((product) => (
                <li key={product}>
                  <Link href="#" className="text-[#CCCCCC] hover:text-[#FFFFFF] transition-colors flex items-center group text-sm">
                    <span className="w-0 h-px bg-[#D4AF37] mr-0 group-hover:w-4 group-hover:mr-3 transition-all duration-300"></span> 
                    {product}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold tracking-widest uppercase text-[#D4AF37] mb-8">Direct Contact</h4>
            <ul className="space-y-6">
              <li className="flex items-start group">
                <Phone className="w-4 h-4 text-[#D4AF37] mr-4 mt-1 flex-shrink-0" />
                <div>
                  <a href="tel:+919035011859" className="text-[#CCCCCC] hover:text-[#FFFFFF] transition-colors text-sm tracking-wider">+91-9035011859</a>
                </div>
              </li>
              <li className="flex items-start group">
                <Mail className="w-4 h-4 text-[#D4AF37] mr-4 mt-1 flex-shrink-0" />
                <div>
                  <a href="mailto:persevcareers@gmail.com" className="text-[#CCCCCC] hover:text-[#FFFFFF] transition-colors text-sm">persevcareers@gmail.com</a>
                </div>
              </li>
              <li className="flex items-start group">
                <MapPin className="w-4 h-4 text-[#D4AF37] mr-4 mt-1 flex-shrink-0" />
                <span className="text-[#CCCCCC] text-sm leading-relaxed">Annamaiah Circle, Beside DMART, Caratlane Building, AIR Bypass Road, Tirupati, Andhra Pradesh</span>
              </li>
            </ul>
          </div>
          
        </div>
        
        <div className="pt-8 border-t border-[#D4AF37]/20 flex flex-col md:flex-row justify-between items-center text-[#CCCCCC] text-xs tracking-wide">
          <p>©Copyright 2026 - SSP Products. Exclusively Reserved.</p>
          <a href="#" className="mt-4 md:mt-0 flex items-center text-[#D4AF37] hover:text-[#FFD700] transition-colors uppercase tracking-widest font-bold">
            <span className="mr-3">WhatsApp Inquiry</span>
            <div className="w-8 h-8 border border-[#D4AF37] flex items-center justify-center rounded-sm">
              <MessageCircle className="w-3.5 h-3.5" />
            </div>
          </a>
        </div>
      </div>
    </footer>
  );
}
