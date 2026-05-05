import React from "react";

export default function Example() {
    return (
        <form className="flex flex-col items-center text-sm text-white">
            <p className="text-xs bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/30 font-medium px-4 py-1.5 rounded-full tracking-widest uppercase shadow-[0_0_15px_rgba(212,175,55,0.05)]">Book Demo</p> 
            <h1 className="text-4xl lg:text-5xl font-serif font-bold py-6 text-center text-white">Let’s Get In <span className="font-serif italic font-light text-transparent bg-clip-text bg-gradient-to-r from-[#C9A646] to-[#FFD700]">Touch.</span></h1>
            <p className="max-md:text-sm text-[#CCCCCC] pb-10 text-center font-light text-lg">
                Or just reach out manually to us at <a href="mailto:persevcareers@gmail.com" className="text-[#D4AF37] hover:text-[#FFD700] hover:underline transition-colors">persevcareers@gmail.com</a>
            </p>
            
            <div className="max-w-md w-full px-4">
                <label htmlFor="name" className="font-medium text-[#CCCCCC] tracking-wide">Full Name</label>
                <div className="flex items-center mt-2 mb-6 h-12 pl-4 bg-[#111111] border border-[#D4AF37]/30 rounded-sm focus-within:border-[#D4AF37] focus-within:shadow-[0_0_15px_rgba(212,175,55,0.2)] transition-all overflow-hidden group">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#D4AF37]/70 group-focus-within:text-[#D4AF37] transition-colors">
                        <path d="M18.311 16.406a9.64 9.64 0 0 0-4.748-4.158 5.938 5.938 0 1 0-7.125 0 9.64 9.64 0 0 0-4.749 4.158.937.937 0 1 0 1.623.938c1.416-2.447 3.916-3.906 6.688-3.906 2.773 0 5.273 1.46 6.689 3.906a.938.938 0 0 0 1.622-.938M5.938 7.5a4.063 4.063 0 1 1 8.125 0 4.063 4.063 0 0 1-8.125 0" fill="currentColor"/>
                    </svg>
                    <input type="text" className="h-full px-3 w-full outline-none bg-transparent text-white placeholder-[#555555]" placeholder="Enter your full name" required />
                </div>
        
                <label htmlFor="email-address" className="font-medium mt-4 text-[#CCCCCC] tracking-wide">Email Address</label>
                <div className="flex items-center mt-2 mb-6 h-12 pl-4 bg-[#111111] border border-[#D4AF37]/30 rounded-sm focus-within:border-[#D4AF37] focus-within:shadow-[0_0_15px_rgba(212,175,55,0.2)] transition-all overflow-hidden group">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#D4AF37]/70 group-focus-within:text-[#D4AF37] transition-colors">
                        <path d="M17.5 3.438h-15a.937.937 0 0 0-.937.937V15a1.563 1.563 0 0 0 1.562 1.563h13.75A1.563 1.563 0 0 0 18.438 15V4.375a.94.94 0 0 0-.938-.937m-2.41 1.874L10 9.979 4.91 5.313zM3.438 14.688v-8.18l5.928 5.434a.937.937 0 0 0 1.268 0l5.929-5.435v8.182z" fill="currentColor"/>
                    </svg>
                    <input type="email" className="h-full px-3 w-full outline-none bg-transparent text-white placeholder-[#555555]" placeholder="Enter your email address" required />
                </div>
        
                <label htmlFor="message" className="font-medium mt-4 text-[#CCCCCC] tracking-wide">Message</label>
                <textarea rows={5} className="w-full mt-2 p-4 bg-[#111111] text-white placeholder-[#555555] border border-[#D4AF37]/30 rounded-sm resize-none outline-none focus:border-[#D4AF37] focus:shadow-[0_0_15px_rgba(212,175,55,0.2)] transition-all" placeholder="Enter your message" required></textarea>
                
                <button type="submit" className="flex items-center justify-center gap-2 mt-8 bg-transparent border border-[#D4AF37] text-[#D4AF37] font-bold tracking-widest uppercase py-4 w-full rounded-sm hover:bg-[#D4AF37] hover:text-[#0A0A0A] transition-all duration-500 shadow-[0_0_15px_rgba(212,175,55,0.1)] hover:shadow-[0_0_25px_rgba(212,175,55,0.3)] group">
                    Submit Request
                    <svg className="mt-0.5 transform group-hover:translate-x-1 transition-transform duration-300" width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="m18.038 10.663-5.625 5.625a.94.94 0 0 1-1.328-1.328l4.024-4.023H3.625a.938.938 0 0 1 0-1.875h11.484l-4.022-4.025a.94.94 0 0 1 1.328-1.328l5.625 5.625a.935.935 0 0 1-.002 1.33" fill="currentColor"/>
                    </svg>
                </button>
            </div>
        </form>
    );
};
