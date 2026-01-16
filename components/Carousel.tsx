
import React, { useState, useEffect, useCallback } from 'react';
import { CarouselImage } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

interface CarouselProps {
  images: CarouselImage[];
  interval?: number;
  height?: string;
}

const Carousel: React.FC<CarouselProps> = ({ images, interval = 5000, height = "h-[70vh] md:h-screen" }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, interval);
    return () => clearInterval(timer);
  }, [nextSlide, interval, isPaused]);

  return (
    <div
      className={`relative w-full ${height} overflow-hidden bg-brand-black`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-brand-black/60 via-transparent to-brand-black z-10"></div>
          <img
            src={images[currentIndex].url}
            alt={images[currentIndex].caption}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center z-20 px-4">
            <div className="text-center overflow-hidden">
              <motion.h2
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="text-4xl md:text-8xl font-black text-white mb-6 drop-shadow-2xl italic font-serif tracking-tight"
              >
                {images[currentIndex].caption}
              </motion.h2>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '8rem' }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="h-1.5 bg-brand-orange mx-auto shadow-[0_0_15px_rgba(252,163,17,0.8)]"
              ></motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Indicators */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 flex space-x-4">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-1 transition-all duration-500 rounded-full ${index === currentIndex ? 'w-16 bg-brand-orange' : 'w-6 bg-brand-white/30'
              }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel;
