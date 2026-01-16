
import React, { useState, useEffect } from 'react';
import { NAV_ITEMS } from '../constants';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled
      ? 'bg-brand-black/30 md:bg-brand-black/20 backdrop-blur-2xl backdrop-saturate-150 py-4 border-b border-brand-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.1)]'
      : 'bg-transparent py-8'
      }`}>
      <div className="max-w-[1400px] mx-auto px-8 flex justify-between items-center">
        <a href="#/" className="group relative">
          <h1 className="text-3xl font-serif font-black tracking-tighter text-brand-white leading-none">
            DANILO <span className="text-brand-orange">MCGARRY</span>
          </h1>
          <motion.div
            className="h-px w-0 bg-brand-orange absolute -bottom-1"
            transition={{ duration: 0.5 }}
            whileHover={{ width: '100%' }}
          ></motion.div>
          <p className="text-[10px] tracking-[0.4em] text-brand-grey/60 uppercase font-extrabold mt-1 transition-colors group-hover:text-brand-orange">
            Global AI & Tech Authority
          </p>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-10 items-center">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.path === '/' ? '#/' : `#${item.path}`}
              className="text-xs font-bold text-brand-grey hover:text-brand-orange transition-all uppercase tracking-[0.2em] relative group py-2"
            >
              <span className="relative z-10">{item.label}</span>
              <motion.span
                className="absolute bottom-0 left-0 h-[2px] bg-brand-orange"
                initial={{ width: 0 }}
                whileHover={{ width: '100%' }}
                transition={{ type: "tween", ease: "easeOut", duration: 0.3 }}
              ></motion.span>
            </a>
          ))}
          <motion.a
            href="#/contact"
            className="px-8 py-3 border border-brand-orange text-brand-orange text-xs font-black uppercase tracking-[0.2em] relative overflow-hidden group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10 group-hover:text-brand-black transition-colors duration-300">Inquire Now</span>
            <div className="absolute inset-0 bg-brand-orange -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out z-0"></div>
          </motion.a>

          <button
            onClick={toggleTheme}
            className="p-2 ml-4 rounded-full border border-brand-white/10 text-brand-white hover:bg-brand-orange hover:text-brand-black transition-all hover:scale-110"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-brand-white p-2 hover:bg-brand-prussian rounded-lg transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-brand-black z-[40] flex flex-col items-center justify-center space-y-8 md:hidden"
          >
            {NAV_ITEMS.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.path === '/' ? '#/' : `#${item.path}`}
                className="text-4xl font-serif font-bold text-brand-white hover:text-brand-orange transition-colors"
                onClick={() => setIsOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.1 }}
              >
                {item.label}
              </motion.a>
            ))}
            <motion.a
              href="#/contact"
              className="px-12 py-4 bg-brand-orange text-brand-black text-lg font-black uppercase tracking-widest"
              onClick={() => setIsOpen(false)}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
            >
              Get In Touch
            </motion.a>
            <motion.button
              onClick={toggleTheme}
              className="p-4 rounded-full border border-brand-white/10 text-brand-white hover:bg-brand-orange hover:text-brand-black transition-all"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              {theme === 'dark' ? <Sun size={24} /> : <Moon size={24} />}
            </motion.button>
            <button
              className="absolute top-8 right-8 text-brand-white"
              onClick={() => setIsOpen(false)}
            >
              <X size={36} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
