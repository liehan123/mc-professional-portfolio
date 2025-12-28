import React, { useState } from "react";
import { Mail, Phone, PlayCircle, Send } from "lucide-react";

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const waText = `Halo Calvin, saya ${name} ingin diskusikan acara.
Tanggal: ${date}
Email: ${email}
Detail: ${message}`;
    const waUrl = `https://wa.me/6287759540977?text=${encodeURIComponent(
      waText
    )}`;
    setSubmitted(true);
    window.open(waUrl, "_blank");
    setTimeout(() => setSubmitted(false), 1500);
  };

  return (
    <section
      id="contact"
      className="py-20 bg-slate-900 border-t border-slate-800"
    >
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-gold-400 font-medium tracking-widest uppercase mb-2">
              Kontak
            </h2>
            <h3 className="text-4xl font-serif font-bold text-white mb-8">
              Mari Bikin Acara Anda Sukses
            </h3>
            <p className="text-slate-300 mb-8 leading-relaxed">
              Tertarik untuk bekerja sama? Silakan isi formulir atau hubungi
              saya melalui kontak di bawah ini untuk mendiskusikan detail acara
              Anda. Jadwal terbatas!
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4 text-slate-300">
                <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-gold-400">
                  <Phone size={20} />
                </div>
                <div>
                  <div className="text-sm text-slate-500">
                    Telepon / WhatsApp
                  </div>
                  <div className="font-medium">+62 877-5954-0977</div>
                </div>
              </div>

              <div className="flex items-center gap-4 text-slate-300">
                <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-gold-400">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="text-sm text-slate-500">Email</div>
                  <div className="font-medium">hello@calvinavizal.my.id</div>
                </div>
              </div>

              <a
                href="https://www.tiktok.com/@calvinavrizal"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-slate-300 hover:text-gold-400 transition-colors"
              >
                <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-gold-400">
                  <PlayCircle size={20} />
                </div>
                <div>
                  <div className="text-sm text-slate-500">TikTok</div>
                  <div className="font-medium">@calvinavrizal</div>
                </div>
              </a>
            </div>
          </div>

          <div className="bg-slate-800 p-8 rounded-2xl shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white text-sm font-medium mb-2">
                    Nama
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:border-gold-500 outline-none transition-colors"
                    placeholder="Nama Anda"
                    required
                  />
                </div>
                <div>
                  <label className="block text-white text-sm font-medium mb-2">
                    Tanggal Acara
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:border-gold-500 outline-none transition-colors"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-white text-sm font-medium mb-2">
                  Email
                </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:border-gold-500 outline-none transition-colors"
                    placeholder="email@contoh.com"
                    required
                />
              </div>
              <div>
                <label className="block text-white text-sm font-medium mb-2">
                  Pesan / Detail Acara
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:border-gold-500 outline-none transition-colors h-32"
                  placeholder="Ceritakan sedikit tentang acara Anda..."
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-gold-500 hover:bg-gold-600 text-slate-900 font-bold py-4 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                {submitted ? "Terkirim!" : "Kirim Pesan"}
                {!submitted && <Send size={18} />}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
