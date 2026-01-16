
import React from 'react';
import Carousel from '../components/Carousel';
import { SPEAKING_IMAGES } from '../constants';
import { ArrowUpRight, Play, Mic2, Star } from 'lucide-react';

const Speaking: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-1000 bg-brand-black">
      <Carousel images={SPEAKING_IMAGES} height="h-[60vh] md:h-[80vh]" />

      <section className="py-32 px-8">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-24">
            <div className="max-w-3xl">
              <h2 className="text-6xl md:text-8xl font-serif font-black text-brand-white italic uppercase tracking-tighter leading-none mb-8">
                The <span className="text-brand-orange">Stage</span>.
              </h2>
              <p className="text-2xl text-brand-grey/60 font-light leading-relaxed">
                Danilo is one of the world's most sought-after speakers on the topics of AI, innovation, and leadership, having addressed audiences at Davos, TEDx, and for the world's leading brands.
              </p>
            </div>
            <a href="#/contact" className="px-12 py-6 bg-brand-orange text-brand-black font-black uppercase tracking-widest hover:scale-105 transition-transform flex items-center gap-4 group">
              Book Danilo <Mic2 size={20} className="group-hover:rotate-12 transition-transform" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-32">
            <div className="aspect-video bg-brand-prussian relative group overflow-hidden">
               <img src="https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=1200" alt="Speaking highlight" className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700" />
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-brand-orange flex items-center justify-center text-brand-black cursor-pointer shadow-2xl hover:scale-110 transition-transform">
                    <Play fill="currentColor" size={32} />
                  </div>
               </div>
               <div className="absolute bottom-6 left-6">
                 <p className="text-brand-orange font-black text-xs uppercase tracking-[0.3em]">Watch Highlight Reel</p>
               </div>
            </div>
            <div className="flex flex-col justify-center space-y-10">
               <div className="flex gap-6 items-start">
                 <Star className="text-brand-orange shrink-0" size={32} />
                 <div>
                   <h4 className="text-2xl font-serif font-bold text-brand-white mb-2">High Energy, High Impact</h4>
                   <p className="text-brand-grey/60">Moving beyond the slides to deliver an experience that inspires action and change.</p>
                 </div>
               </div>
               <div className="flex gap-6 items-start">
                 <Mic2 className="text-brand-orange shrink-0" size={32} />
                 <div>
                   <h4 className="text-2xl font-serif font-bold text-brand-white mb-2">Global Authority</h4>
                   <p className="text-brand-grey/60">Drawing from real-world transformations at the highest levels of global business.</p>
                 </div>
               </div>
            </div>
          </div>

          <h3 className="text-brand-orange uppercase tracking-[0.4em] font-black text-xs mb-12 flex items-center">
            <span className="w-12 h-px bg-brand-orange mr-4"></span> Signature Keynotes
          </h3>
          <div className="space-y-6">
            {[
              { title: "The Sovereign Intelligence", topic: "Geopolitics, National AI Strategies, and the New Global Order." },
              { title: "Beyond the Hype Cycle", topic: "Practical implementation of AI in complex legacy organizations." },
              { title: "Humans 2.0", topic: "How AI will augment human capability and redefine the future of work." }
            ].map((talk, i) => (
              <div key={i} className="group p-12 border border-brand-white/10 hover:bg-brand-prussian transition-all duration-500 cursor-pointer flex justify-between items-center">
                <div>
                   <p className="text-brand-orange text-xs font-black uppercase tracking-[0.3em] mb-4 italic opacity-50">Topic 0{i+1}</p>
                   <h4 className="text-3xl md:text-4xl font-serif font-bold text-brand-white group-hover:text-brand-orange transition-colors">{talk.title}</h4>
                   <p className="text-brand-grey/40 text-lg mt-3 font-light">{talk.topic}</p>
                </div>
                <ArrowUpRight size={48} className="text-brand-white/10 group-hover:text-brand-orange group-hover:rotate-45 transition-all hidden md:block" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Speaking;
