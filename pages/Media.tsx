
import React from 'react';
import { MEDIA_MENTIONS } from '../constants';
import { ExternalLink, Play, Tv, BookOpen, Quote } from 'lucide-react';

const Media: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-1000 bg-brand-black">
      <div className="pt-64 pb-32 px-8 border-b border-brand-white/5">
        <div className="max-w-[1400px] mx-auto">
          <h1 className="text-7xl md:text-9xl font-serif font-black text-brand-white mb-12 tracking-tighter leading-none italic">
            Media.
          </h1>
          <p className="text-2xl text-brand-grey/60 font-light max-w-2xl leading-relaxed">
            Leading the global conversation on technology and leadership. Featured in the world's most prestigious publications.
          </p>
        </div>
      </div>

      <section className="py-32 px-8">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
            {MEDIA_MENTIONS.map((item, i) => (
              <div key={i} className="group p-12 bg-brand-prussian/20 border border-brand-white/5 hover:bg-brand-prussian transition-all duration-700 flex flex-col justify-between">
                <div>
                  <p className="text-brand-orange font-black text-[10px] uppercase tracking-[0.4em] mb-10 flex items-center gap-3">
                    <BookOpen size={14} /> {item.site}
                  </p>
                  <h4 className="text-2xl font-serif font-bold text-brand-white mb-12 italic leading-snug group-hover:text-brand-orange transition-colors">"{item.title}"</h4>
                </div>
                <div className="flex justify-between items-center text-[10px] uppercase font-black tracking-widest text-brand-grey/30">
                  <span>{item.year}</span>
                  <ExternalLink size={16} className="group-hover:text-brand-orange transition-colors" />
                </div>
              </div>
            ))}
          </div>

          <div className="bg-brand-prussian p-12 md:p-24 border border-brand-orange/20 relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-12 opacity-5 text-brand-orange">
               <Tv size={200} />
             </div>
             <div className="relative z-10 max-w-3xl">
               <h3 className="text-4xl md:text-6xl font-serif font-black text-brand-white mb-10 italic">The Executive <span className="text-brand-orange">Briefing</span> Podcast</h3>
               <p className="text-xl text-brand-grey/70 font-light mb-12 leading-relaxed">
                 Join Danilo for monthly deep-dives into the strategic shifts happening at the bleeding edge of AI, featuring guest insights from the world's top tech leaders.
               </p>
               <button className="px-12 py-5 bg-brand-orange text-brand-black font-black uppercase tracking-widest flex items-center gap-4 hover:scale-105 transition-transform">
                 Listen on Spotify <Play fill="currentColor" size={20} />
               </button>
             </div>
          </div>
        </div>
      </section>

      <section className="py-32 px-8 bg-brand-white text-brand-black">
        <div className="max-w-[1400px] mx-auto text-center">
           <Quote size={64} className="mx-auto mb-10 text-brand-orange opacity-50" />
           <p className="text-3xl md:text-5xl font-serif font-bold italic leading-relaxed mb-12 max-w-5xl mx-auto">
             "Danilo McGarry provides a level of clarity in the AI chaos that is rarely found in today's tech landscape."
           </p>
           <p className="text-lg font-black uppercase tracking-widest">— Forbes Magazine</p>
        </div>
      </section>
    </div>
  );
};

export default Media;
