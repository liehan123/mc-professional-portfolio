import React from 'react';
import { Heart, Briefcase, PartyPopper, Music } from 'lucide-react';

const services = [
  {
    icon: <Heart size={40} />,
    title: "Pernikahan (Wedding)",
    desc: "Menciptakan suasana romantis, sakral, namun tetap hangat dan menyenangkan untuk hari bahagia Anda."
  },
  {
    icon: <Briefcase size={40} />,
    title: "Corporate Events",
    desc: "Profesional, tepat waktu, dan berkelas. Cocok untuk seminar, gathering, product launching, hingga gala dinner."
  },
  {
    icon: <PartyPopper size={40} />,
    title: "Social Gatherings",
    desc: "Ulang tahun, reuni, atau arisan. Membawa energi tinggi dan permainan interaktif yang seru."
  },
  {
    icon: <Music size={40} />,
    title: "Musik & Konser",
    desc: "Menjaga hype penonton tetap tinggi dari awal hingga akhir pertunjukan dengan stage presence yang kuat."
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-gold-400 font-medium tracking-widest uppercase mb-2">Layanan</h2>
          <h3 className="text-4xl font-serif font-bold text-white">Keahlian Untuk Setiap Momen</h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <div 
              key={idx} 
              className="group p-8 bg-slate-900 rounded-xl border border-slate-800 hover:border-gold-500/50 transition-all duration-300 hover:-translate-y-2"
            >
              <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center text-gold-400 mb-6 group-hover:bg-gold-500 group-hover:text-slate-900 transition-colors duration-300">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold text-white mb-4 font-serif">{service.title}</h4>
              <p className="text-slate-400 leading-relaxed text-sm">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;