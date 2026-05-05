import Example from "@/components/ui/form-1";

export default function DemoSection() {
  return (
    <section id="demo" className="py-24 lg:py-32 bg-[#0A0A0A] relative border-t border-[#D4AF37]/20">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-[0.03] pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex justify-center">
        <div className="w-full max-w-3xl bg-[#111111] p-10 lg:p-16 border border-[#D4AF37]/20 rounded-sm shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
          <Example />
        </div>
      </div>
    </section>
  );
}
