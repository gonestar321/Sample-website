import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const FloatingParticles: React.FC = () => {
    // Generate random particles only on client-side to match hydrations
    const [particles, setParticles] = useState<Array<{
        width: number;
        height: number;
        top: number;
        left: number;
        animationDuration: number;
        delay: number;
    }>>([]);

    useEffect(() => {
        const particleCount = 15;
        const newParticles = Array.from({ length: particleCount }).map(() => ({
            width: Math.random() * 300 + 50,
            height: Math.random() * 300 + 50,
            top: Math.random() * 100,
            left: Math.random() * 100,
            animationDuration: Math.random() * 20 + 10,
            delay: Math.random() * 5
        }));
        setParticles(newParticles);
    }, []);

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {particles.map((p, i) => (
                <motion.div
                    key={i}
                    className="absolute rounded-full bg-brand-orange/5 blur-[80px]"
                    style={{
                        width: p.width,
                        height: p.height,
                        top: `${p.top}%`,
                        left: `${p.left}%`,
                    }}
                    animate={{
                        y: [0, -50, 0],
                        x: [0, 30, 0],
                        opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                        duration: p.animationDuration,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: p.delay,
                    }}
                />
            ))}
        </div>
    );
};

export default FloatingParticles;
