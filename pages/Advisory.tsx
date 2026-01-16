
import React from 'react';
import { ADVISORY_PILLARS } from '../constants';
import { ShieldCheck, TrendingUp, Zap, ChevronRight, BarChart3, ArrowRight } from 'lucide-react';

const Advisory: React.FC = () => {
  return (
    <div className="animate-in fade-in bg-brand-black">
      <div className="pt-64 pb-32 px-8 bg-mesh">
        <div className="max-w-[1400px] mx-auto text-center md:text-left">
          <h3 className="text-brand-orange uppercase tracking-[0.4em] font-black text-xs mb-8">Strategic Counsel</h3>
          <h1 className="text-6xl md:text-9xl font-serif font-black text-brand-white mb-12 tracking-tighter leading-none italic">
            Advisory.
          </h1>
          <p className="text-2xl md:text-4xl text-brand-grey font-light max-w-4xl leading-snug">
            C-Suite strategy and board-level guidance for organizations navigating the <span className="text-brand-white font-bold italic">complexities</span> of the digital age.
          </p>
        </div>
      </div>

      <section className="py-32 px-8 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {ADVISORY_PILLARS.map((pillar, i) => (
            <div key={i} className="p-16 bg-brand-prussian/30 border border-brand-white/5 hover:border-brand-orange/30 transition-all duration-700 group">
              <div className="w-16 h-16 bg-brand-orange flex items-center justify-center text-brand-black mb-10 group-hover:scale-110 transition-transform">
                {i === 0 ? <ShieldCheck /> : i === 1 ? <BarChart3 /> : <Zap />}
              </div>
              <h4 className="text-3xl font-serif font-bold text-brand-white mb-6 italic">{pillar.title}</h4>
              <p className="text-brand-grey/60 text-lg leading-relaxed mb-10">{pillar.desc}</p>
              <div className="w-10 h-1 bg-brand-orange group-hover:w-full transition-all duration-500"></div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-32 px-8 bg-brand-white text-brand-black min-h-[200vh] relative">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-20">

          {/* Sticky Image Column */}
          <div className="hidden md:block relative h-full">
            <div className="sticky top-32 h-[80vh] w-full">
              <div className="absolute -inset-4 border-2 border-brand-orange rotate-3 z-0"></div>
              <img
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800"
                alt="Public Speaking"
                className="relative z-10 w-full h-full object-cover shadow-2xl grayscale hover:grayscale-0 transition-all duration-1000"
              />
            </div>
          </div>

          {/* Scrolling Content Column */}
          <div className="space-y-[50vh] py-[10vh]">

            {/* Scroll Section 1 */}
            <div className="min-h-[50vh] flex flex-col justify-center opacity-30 hover:opacity-100 transition-opacity duration-700">
              <h2 className="text-5xl font-serif font-black italic mb-8 uppercase leading-none">The <span className="text-brand-orange underline">Edge</span>.</h2>
              <p className="text-xl font-medium leading-relaxed mb-10">
                Consulting isn't just about advice; it's about implementation. Danilo works directly with boards to ensure that AI initiatives aren't just pilot projects, but core drivers of business value.
              </p>
              <ul className="space-y-6">
                {['Strategic Board Representation', 'AI Ethics & Governance Frameworks', 'Digital Transformation Audits', 'Vendor & Ecosystem Strategy'].map(item => (
                  <li key={item} className="flex items-center gap-4 text-lg font-bold">
                    <div className="w-2 h-2 bg-brand-orange rounded-full"></div> {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Scroll Section 2 - Public Speaker */}
            <div className="min-h-[50vh] flex flex-col justify-center opacity-30 hover:opacity-100 transition-opacity duration-700">
              <h2 className="text-5xl font-serif font-black italic mb-8 uppercase leading-none">Keynote <span className="text-brand-orange underline">Mastery</span>.</h2>
              <p className="text-xl font-medium leading-relaxed mb-10">
                Captivating audiences worldwide, Danilo demystifies complex technologies, turning them into actionable insights for leaders. From Davos to Dubai, his talks inspire bold action.
              </p>
              <ul className="space-y-6">
                {['Global Keynote Speaker', 'TEDx Speaker', 'Fortune 500 Summits', 'Future of Work & AI'].map(item => (
                  <li key={item} className="flex items-center gap-4 text-lg font-bold">
                    <div className="w-2 h-2 bg-brand-orange rounded-full"></div> {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Scroll Section 3 - Thought Leadership (Extra) */}
            <div className="min-h-[50vh] flex flex-col justify-center opacity-30 hover:opacity-100 transition-opacity duration-700">
              <h2 className="text-5xl font-serif font-black italic mb-8 uppercase leading-none">Thought <span className="text-brand-orange underline">Leadership</span>.</h2>
              <p className="text-xl font-medium leading-relaxed mb-10">
                Authoring pivotal reports and influencing policy, his voice shapes the narrative around responsible AI adoption and digital sovereignty.
              </p>
            </div>

          </div>
        </div>
      </section>

      <section className="py-32 px-8 bg-brand-black text-center">
        <h3 className="text-brand-orange uppercase tracking-[0.4em] font-black text-xs mb-8 italic">Ready to transform?</h3>
        <button className="text-5xl md:text-7xl font-serif font-black text-brand-white hover:text-brand-orange transition-colors flex items-center justify-center gap-6 group mx-auto">
          Start a Conversation <ChevronRight size={64} className="group-hover:translate-x-4 transition-transform" />
        </button>
      </section>
    </div>
  );
};

export default Advisory;
