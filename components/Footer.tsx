
import React from 'react';
import { Linkedin, Twitter, Youtube, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const footerVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

const staggerFooter = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-black border-t border-brand-white/5 pt-32 pb-12 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-8">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-32"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerFooter}
        >
          <motion.div className="md:col-span-2" variants={footerVariants}>
            <h2 className="text-5xl font-serif font-black text-brand-white mb-10 leading-tight">
              Lead with <span className="italic text-brand-orange">Wisdom</span> in the Age of Intelligence.
            </h2>
            <p className="text-brand-grey/60 text-xl max-w-lg mb-12 font-light leading-relaxed">
              Strategically navigating the complex intersections of Artificial Intelligence, humanity, and global business growth.
            </p>
            <div className="flex space-x-4">
              {[Linkedin, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-14 h-14 bg-brand-prussian flex items-center justify-center text-brand-white hover:bg-brand-orange hover:text-brand-black transition-all duration-500 rounded-full group relative overflow-hidden">
                  <span className="absolute inset-0 bg-brand-orange translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></span>
                  <Icon size={22} className="relative z-10 group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div variants={footerVariants}>
            <h4 className="text-brand-orange font-black text-xs uppercase tracking-[0.3em] mb-10">Strategic Navigation</h4>
            <ul className="space-y-6 text-brand-grey/80 font-medium">
              {['Case Studies', 'Speaker Press Kit', 'AI Report 2024', 'Strategic Podcast'].map(item => (
                <li key={item}>
                  <a href="#" className="hover:text-brand-orange flex items-center transition-colors group">
                    <span className="relative">
                      {item}
                      <span className="absolute -bottom-1 left-0 w-0 h-px bg-brand-orange group-hover:w-full transition-all duration-300"></span>
                    </span>
                    <ArrowUpRight size={14} className="ml-2 opacity-0 group-hover:opacity-100 -translate-y-1 transition-all" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={footerVariants}>
            <h4 className="text-brand-orange font-black text-xs uppercase tracking-[0.3em] mb-10">Global Presence</h4>
            <div className="space-y-6">
              <p className="text-brand-white text-lg font-bold">London | Dubai | New York</p>
              <div className="space-y-2">
                <p className="text-brand-grey/50 text-sm uppercase tracking-widest font-bold">Inquiries</p>
                <a href="mailto:contact@danilomcgarry.com" className="text-brand-white hover:text-brand-orange transition-colors block underline underline-offset-8 decoration-brand-orange/30 hover:decoration-brand-orange">
                  contact@danilomcgarry.com
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="flex flex-col md:flex-row justify-between items-center text-[10px] text-brand-grey/30 border-t border-brand-white/5 pt-12 uppercase tracking-[0.3em] font-black"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <p>© {new Date().getFullYear()} DANILO MCGARRY CLONE. BUILT FOR EXCELLENCE.</p>
          <div className="flex space-x-12 mt-6 md:mt-0">
            <a href="#" className="hover:text-brand-orange transition-colors">Privacy</a>
            <a href="#" className="hover:text-brand-orange transition-colors">Legal</a>
            <a href="#" className="hover:text-brand-orange transition-colors">Sitemap</a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
