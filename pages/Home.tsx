
import React, { useState } from 'react';
import Carousel from '../components/Carousel';
import { HERO_IMAGES, SERVICES, PARTNERS } from '../constants';
import { getAIInsight } from '../services/gemini';
import { InsightResponse } from '../types';
import { ArrowRight, Loader2, Quote, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import MagneticButton from '../components/ui/MagneticButton';
import FloatingParticles from '../components/ui/FloatingParticles';

const fadeInUp = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const Home: React.FC = () => {
  const [aiInsight, setAiInsight] = useState<InsightResponse | null>(null);
  const [loadingInsight, setLoadingInsight] = useState(false);
  const [topic, setTopic] = useState('AI Ethics');

  const fetchInsight = async () => {
    setLoadingInsight(true);
    const result = await getAIInsight(topic);
    setAiInsight(result);
    setLoadingInsight(false);
  };

  return (
    <div className="w-full bg-brand-black overflow-hidden">
      <Carousel images={HERO_IMAGES} />

      {/* Trust Bar */}
      <section className="py-16 bg-brand-prussian/30 border-y border-brand-white/5 relative">
        <div className="max-w-[1400px] mx-auto px-8 relative z-10">
          <div className="flex flex-wrap justify-between items-center gap-10 opacity-30 hover:opacity-100 transition-opacity duration-1000">
            {PARTNERS.map((partner, i) => (
              <motion.span
                key={partner}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-2xl font-serif font-black tracking-tighter text-brand-white uppercase italic"
              >
                {partner}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-32 px-8 relative bg-brand-black">
        <FloatingParticles />
        <div className="max-w-[1200px] mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.h3 variants={fadeInUp} className="text-brand-orange uppercase tracking-[0.4em] font-black text-xs mb-8 flex items-center">
                <span className="w-10 h-px bg-brand-orange mr-4"></span> The Authority
              </motion.h3>
              <motion.h2 variants={fadeInUp} className="text-5xl md:text-7xl font-serif font-black mb-10 leading-[1.1] text-brand-white">
                Redefining the <span className="text-brand-orange">Human-AI</span> Synergy
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-2xl text-brand-grey/70 leading-relaxed font-light mb-12">
                Ranked in the top 50 most influential people in AI, Danilo McGarry is a strategic advisor to Fortune 500 boards, bridging the gap between technological disruption and sustainable corporate growth.
              </motion.p>
              <motion.div variants={fadeInUp}>
                <MagneticButton className="group flex items-center space-x-6 text-brand-orange font-black uppercase tracking-[0.3em] text-sm">
                  <span>Discover the Vision</span>
                  <span className="w-12 h-12 rounded-full border border-brand-orange/30 flex items-center justify-center group-hover:bg-brand-orange group-hover:text-brand-black transition-all">
                    <ArrowRight size={20} />
                  </span>
                </MagneticButton>
              </motion.div>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <div className="absolute -inset-4 border border-brand-orange/20 -rotate-3 z-0"></div>
              <img
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800"
                alt="Strategic Digital Transformation"
                className="relative z-10 w-full aspect-square object-cover shadow-[0_0_50px_rgba(0,0,0,0.5)] grayscale hover:grayscale-0 transition-all duration-700"
              />
              <motion.div
                className="absolute -bottom-10 -left-10 bg-brand-orange p-10 z-20 hidden lg:block shadow-2xl"
                initial={{ x: -50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                <Quote size={40} className="text-brand-black mb-4" />
                <p className="text-brand-black font-black text-xl italic leading-tight">
                  "AI is not a tool, it's a new layer of organizational intelligence."
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-32 px-8 bg-brand-black relative">
        <div className="max-w-[1400px] mx-auto relative z-10">
          <motion.div
            className="mb-20 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h4 className="text-brand-orange uppercase tracking-[0.4em] font-black text-xs mb-4">Core Competencies</h4>
            <h2 className="text-5xl md:text-6xl font-serif font-black text-brand-white italic">Strategic Pillars</h2>
          </motion.div>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-px bg-brand-white/5 border border-brand-white/5"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {SERVICES.map((service, idx) => (
              <motion.div
                key={idx}
                className="bg-brand-black p-16 group hover:bg-brand-prussian transition-all duration-700 relative overflow-hidden"
                variants={fadeInUp}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/5 rounded-full blur-[40px] translate-x-10 -translate-y-10 group-hover:bg-brand-orange/10 transition-all duration-700"></div>
                <p className="text-brand-orange/30 text-8xl font-serif italic font-black mb-8 transition-colors group-hover:text-brand-orange relative z-10">0{idx + 1}</p>
                <h4 className="text-3xl font-serif font-bold text-brand-white mb-6 group-hover:translate-x-2 transition-transform relative z-10">{service.title}</h4>
                <p className="text-brand-grey/50 text-lg leading-relaxed mb-10 group-hover:text-brand-grey transition-colors relative z-10">
                  {service.description}
                </p>
                <div className="w-12 h-1 bg-brand-orange/20 group-hover:w-full transition-all duration-700 relative z-10"></div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* AI Strategist Interactive */}
      <section className="py-32 px-8 relative">
        <FloatingParticles />
        <motion.div
          className="max-w-[1000px] mx-auto bg-brand-prussian/40 backdrop-blur-md p-12 md:p-24 border border-brand-orange/10 relative shadow-2xl overflow-hidden"
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/10 blur-[100px] -z-10"></div>
          <div className="flex items-center gap-6 mb-12">
            <div className="w-20 h-px bg-brand-orange"></div>
            <h3 className="text-3xl font-serif font-black text-brand-white">Strategic <span className="text-brand-orange italic">AI Oracle</span></h3>
          </div>
          <p className="text-brand-grey/60 text-xl mb-12 font-light italic">
            "Leveraging LLMs to synthesize executive-level insights on emerging technological landscapes."
          </p>
          <div className="flex flex-col md:flex-row gap-6 mb-16 relative z-20">
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="flex-1 bg-brand-black/50 border-b-2 border-brand-white/10 px-6 py-4 text-2xl text-brand-white focus:outline-none focus:border-brand-orange transition-all placeholder:text-brand-grey/20 font-serif"
              placeholder="Inquire on a topic..."
            />
            <MagneticButton
              onClick={fetchInsight}
              isLoading={loadingInsight}
              className="px-12 py-5 bg-brand-orange text-brand-black font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all disabled:opacity-50 shadow-lg shadow-brand-orange/20"
            >
              {loadingInsight ? <Loader2 className="animate-spin" size={24} /> : 'Synthesize'}
            </MagneticButton>
          </div>

          <AnimatePresence mode="wait">
            {aiInsight && (
              <motion.div
                key="insight"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-12"
              >
                <div className="bg-brand-black/40 p-10 border-l-8 border-brand-orange">
                  <p className="text-2xl text-brand-white leading-relaxed italic font-serif opacity-90">
                    "{aiInsight.content}"
                  </p>
                </div>
                <div className="flex flex-wrap gap-4">
                  {aiInsight.references.map((ref, i) => (
                    <span key={i} className="px-6 py-2 border border-brand-orange/30 text-brand-orange text-xs font-black uppercase tracking-widest rounded-full">
                      {ref}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
