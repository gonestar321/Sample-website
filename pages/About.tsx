
import React from 'react';
import Carousel from '../components/Carousel';
import { ABOUT_IMAGES } from '../constants';
import { Award, Briefcase, Globe, Target } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-1000 bg-brand-black">
      <Carousel images={ABOUT_IMAGES} height="h-[60vh] md:h-[80vh]" />
      
      <section className="py-32 px-8 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-start">
          <div className="space-y-12">
            <h2 className="text-5xl md:text-7xl font-serif font-black text-brand-white italic leading-tight">
              A Career Built on <span className="text-brand-orange">Transformation</span>.
            </h2>
            <div className="w-32 h-2 bg-brand-orange shadow-[0_0_15px_rgba(252,163,17,0.5)]"></div>
            <div className="space-y-8 text-brand-grey/80 text-xl font-light leading-relaxed">
              <p>Danilo McGarry is an award-winning executive recognized globally for his contributions to the field of Artificial Intelligence and Digital Transformation.</p>
              <p>Having spearheaded some of the largest technological shifts in history for financial titans and global conglomerates, Danilo brings a unique perspective that blends deep technical knowledge with boardroom pragmatism.</p>
              <p>Consistently ranking in the Top 50 Most Influential People in AI globally, he serves as a lighthouse for organizations navigating the fog of digital disruption.</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { label: 'Fortune 500 Clients', val: '100+', icon: <Briefcase /> },
              { label: 'Global Keynotes', val: '300+', icon: <Globe /> },
              { label: 'Strategic Pillars', val: '04', icon: <Target /> },
              { label: 'Global Awards', val: '15', icon: <Award /> }
            ].map((stat, i) => (
              <div key={i} className="bg-brand-prussian p-12 border border-brand-white/5 group hover:border-brand-orange/50 transition-all duration-500 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5 text-brand-orange group-hover:opacity-20 transition-opacity">
                  {stat.icon}
                </div>
                <p className="text-6xl font-serif font-black text-brand-orange mb-4 italic transition-transform group-hover:scale-105">{stat.val}</p>
                <p className="text-brand-grey/40 text-sm uppercase tracking-widest font-extrabold">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 px-8 bg-brand-prussian/20">
        <div className="max-w-[1000px] mx-auto text-center">
          <h3 className="text-brand-orange uppercase tracking-[0.4em] font-black text-xs mb-8">The Philosophy</h3>
          <p className="text-3xl md:text-5xl font-serif font-bold text-brand-white italic leading-relaxed">
            "We aren't just building faster machines; we are expanding the horizon of human potential."
          </p>
          <div className="mt-16 flex justify-center gap-10">
             <div className="h-px w-20 bg-brand-orange self-center"></div>
             <p className="text-brand-grey uppercase tracking-widest font-black text-sm italic">Danilo McGarry</p>
             <div className="h-px w-20 bg-brand-orange self-center"></div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
