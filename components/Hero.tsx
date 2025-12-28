import React from 'react';
import { ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=2070&auto=format&fit=crop" 
          alt="MC on stage" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/80 to-slate-900/40"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <h2 className="text-gold-400 font-medium tracking-[0.2em] uppercase mb-4 animate-fade-in-up">
          Master of Ceremonies
        </h2>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-6 leading-tight">
          Menghidupkan <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 to-gold-600">
            Momen Spesial
          </span>
        </h1>
        <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed">
          Lebih dari sekadar pembicara. Saya menciptakan suasana, menghubungkan audiens, dan memastikan acara Anda berjalan sempurna dan tak terlupakan.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="#ai-demo"
            className="px-8 py-4 bg-transparent border border-gold-400 text-gold-400 hover:bg-gold-400 hover:text-slate-900 font-bold rounded-full transition-all duration-300"
          >
            Coba Gaya MC Saya (AI)
          </a>
          <a 
            href="#contact"
            className="px-8 py-4 bg-gold-500 hover:bg-gold-600 text-slate-900 font-bold rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(245,158,11,0.3)]"
          >
            Hubungi Saya
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-slate-400">
        <ArrowDown size={32} />
      </div>
    </section>
  );
};

export default Hero;