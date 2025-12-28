import React from "react";
import { Award, Users, Calendar, Mic } from "lucide-react";
// @ts-ignore: allow importing image without type declarations
import heroImg from "../assets/about-hero.png";

const stats = [
  {
    icon: <Calendar className="w-6 h-6" />,
    value: "500+",
    label: "Acara Sukses",
  },
  {
    icon: <Users className="w-6 h-6" />,
    value: "50K+",
    label: "Audiens Terhibur",
  },
  {
    icon: <Award className="w-6 h-6" />,
    value: "10+",
    label: "Tahun Pengalaman",
  },
  { icon: <Mic className="w-6 h-6" />, value: "100%", label: "Dedikasi" },
];

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
            <div className="relative z-10 rounded-lg overflow-hidden shadow-2xl border-4 border-slate-800">
              <img
                src={heroImg}
                alt="MC Calvin Avrizal"
                className="w-full h-auto object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            {/* <div className="absolute top-10 -left-10 w-24 h-24 bg-gold-500 rounded-full z-0 hidden md:block"></div> */}
            {/* <div className="absolute -bottom-10 -right-10 w-48 h-48 border-2 border-gold-500/30 z-20 hidden md:block"></div> */}
          </div>

          <div className="lg:w-1/2 text-left">
            <h2 className="text-gold-400 font-medium tracking-widest uppercase mb-2">
              Tentang Saya
            </h2>
            <h3 className="text-4xl font-serif font-bold text-white mb-6">
              Suara di Balik Momen Berharga
            </h3>
            <p className="text-slate-300 text-lg mb-6 leading-relaxed">
              Halo! Saya adalah seorang Master of Ceremonies profesional yang
              percaya bahwa setiap acara memiliki jiwa. Tugas saya bukan hanya
              berbicara, tetapi membangun jembatan emosi antara penyelenggara
              dan tamu.
            </p>
            <p className="text-slate-300 text-lg mb-8 leading-relaxed">
              Dengan pengalaman lebih dari satu dekade menangani berbagai skala
              acara, mulai dari resepsi pernikahan yang intim hingga konferensi
              perusahaan berskala internasional, saya memiliki fleksibilitas
              untuk menyesuaikan diri dengan tone dan kebutuhan unik acara Anda.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="text-center p-4 bg-slate-800 rounded-lg border border-slate-700 hover:border-gold-500/50 transition-colors"
                >
                  <div className="text-gold-400 mb-2 flex justify-center">
                    {stat.icon}
                  </div>
                  <div className="text-2xl font-bold text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-400 uppercase tracking-wide">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
