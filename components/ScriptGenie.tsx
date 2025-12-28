import React, { useState } from 'react';
import { Mic, Sparkles, Loader2, PlayCircle, Copy } from 'lucide-react';
import { generateMCScript } from '../services/geminiService';
import { EventTone, ScriptRequest } from '../types';

const ScriptGenie: React.FC = () => {
  const [eventType, setEventType] = useState('');
  const [tone, setTone] = useState<EventTone>(EventTone.FORMAL);
  const [details, setDetails] = useState('');
  const [script, setScript] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventType) return;

    setLoading(true);
    setScript('');
    
    const request: ScriptRequest = {
      eventType,
      tone,
      details: details || 'Tidak ada detail khusus.'
    };

    const result = await generateMCScript(request);
    setScript(result);
    setLoading(false);
  };

  return (
    <section id="ai-demo" className="py-20 bg-slate-850 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-slate-800 border border-slate-700 text-gold-400 text-sm font-medium mb-4">
            <Sparkles size={16} />
            <span>Powered by Gemini AI</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4">Demo Gaya Bicara</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Ingin tahu bagaimana saya akan membawakan acara Anda? Gunakan simulator ini untuk membuat contoh script pembukaan secara instan sesuai kebutuhan Anda.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Input Form */}
          <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Mic className="text-gold-500" />
              Detail Acara
            </h3>
            
            <form onSubmit={handleGenerate} className="space-y-6">
              <div>
                <label className="block text-slate-400 text-sm font-medium mb-2">Jenis Acara</label>
                <input 
                  type="text" 
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  placeholder="Contoh: Pernikahan Adat Jawa, Gala Dinner Perusahaan, Ulang Tahun ke-17"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-400 text-sm font-medium mb-2">Tone / Gaya Bahasa</label>
                <div className="grid grid-cols-2 gap-3">
                  {Object.values(EventTone).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTone(t)}
                      className={`px-3 py-2 rounded-lg text-sm font-medium border transition-all ${
                        tone === t 
                          ? 'bg-gold-500/10 border-gold-500 text-gold-400' 
                          : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-slate-400 text-sm font-medium mb-2">Detail Tambahan (Opsional)</label>
                <textarea 
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Contoh: Nama pengantin Budi & Siti, dresscode putih, ada doorprize utama mobil."
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-all h-24"
                />
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-slate-950 font-bold py-4 rounded-xl shadow-lg transform hover:-translate-y-1 transition-all disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2"
              >
                {loading ? <Loader2 className="animate-spin" /> : <PlayCircle />}
                {loading ? 'Sedang Merangkai Kata...' : 'Buat Contoh Opening'}
              </button>
            </form>
          </div>

          {/* Output Display */}
          <div className="relative h-full min-h-[400px]">
             {/* Decorative element resembling a cue card or teleprompter */}
            <div className={`absolute inset-0 bg-slate-900 rounded-2xl border-2 ${script ? 'border-gold-500/50' : 'border-slate-800'} shadow-2xl transition-colors duration-500`}>
              <div className="h-full flex flex-col p-8">
                <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-800">
                  <h3 className="text-xl font-bold text-white">Preview Naskah</h3>
                  {script && (
                    <button 
                      onClick={() => navigator.clipboard.writeText(script)}
                      className="text-slate-400 hover:text-gold-400 transition-colors"
                      title="Salin Naskah"
                    >
                      <Copy size={20} />
                    </button>
                  )}
                </div>

                <div className="flex-1 overflow-y-auto custom-scrollbar">
                  {loading ? (
                    <div className="h-full flex flex-col items-center justify-center text-slate-500">
                      <Loader2 size={48} className="animate-spin text-gold-500 mb-4" />
                      <p>Menghubungkan ke imajinasi kreatif...</p>
                    </div>
                  ) : script ? (
                    <div className="prose prose-invert max-w-none">
                      <p className="text-xl leading-relaxed font-serif text-slate-200 whitespace-pre-wrap">
                        {script}
                      </p>
                    </div>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-slate-600 opacity-50">
                      <Mic size={64} className="mb-4" />
                      <p className="text-center max-w-xs">Isi form di samping untuk melihat keajaiban kata-kata yang bisa saya tawarkan untuk acara Anda.</p>
                    </div>
                  )}
                </div>
                
                {script && (
                  <div className="mt-6 pt-4 border-t border-slate-800 text-center">
                    <p className="text-sm text-slate-400 italic">
                      *Ini hanya contoh yang dibuat oleh AI. Naskah asli akan disesuaikan lebih personal.
                    </p>
                  </div>
                )}
              </div>
            </div>
            
            {/* Visual Flair */}
            <div className="absolute -z-10 top-10 -right-10 w-full h-full border border-slate-700 rounded-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScriptGenie;