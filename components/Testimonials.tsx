import React from 'react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Sarah & Dimas",
    role: "Pengantin",
    quote: "MC yang sangat peka situasi! Bisa bikin suasana haru saat akad, tapi pecah banget saat resepsi. Thank you banget udah bikin hari kami sempurna."
  },
  {
    name: "PT. Teknologi Maju",
    role: "Event Manager",
    quote: "Sangat profesional. Briefing singkat tapi eksekusi di panggung sangat on-point. Mampu handle technical issue dengan tenang tanpa audiens sadar."
  },
  {
    name: "Komunitas Kreatif",
    role: "Ketua Panitia",
    quote: "Energinya gak abis-abis dari pagi sampe malem. Crowd control-nya juara! Acara jadi hidup banget."
  }
];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-slate-950">
      <div className="container mx-auto px-6">
        <h2 className="text-center text-4xl font-serif font-bold text-white mb-16">Kata Mereka</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-slate-900 p-8 rounded-xl border border-slate-800 relative">
              <Quote className="text-gold-500/20 absolute top-4 right-4 w-12 h-12" />
              <p className="text-slate-300 mb-6 italic leading-relaxed">"{t.quote}"</p>
              <div>
                <h4 className="text-gold-400 font-bold font-serif">{t.name}</h4>
                <span className="text-slate-500 text-sm">{t.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;