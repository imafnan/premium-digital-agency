'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { HeroData } from '../types';
import { Button } from './ui/Button';

interface HeroProps {
  data: HeroData | null;
  loading?: boolean;
}

export const Hero: React.FC<HeroProps> = ({ data, loading }) => {
  if (loading || !data) {
    return (
      <section id="home" className="min-h-screen pt-32 pb-20 px-6 flex items-center justify-center bg-dot-grid">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-6">
            <div className="h-6 w-32 bg-zinc-800 rounded animate-pulse" />
            <div className="h-16 w-full bg-zinc-800 rounded-lg animate-pulse" />
            <div className="h-24 w-full bg-zinc-800 rounded-lg animate-pulse" />
            <div className="h-12 w-40 bg-zinc-800 rounded-lg animate-pulse" />
          </div>
          <div className="h-[450px] w-full bg-zinc-800 rounded-2xl animate-pulse" />
        </div>
      </section>
    );
  }

  // Smooth entrance container
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring' as const, stiffness: 100, damping: 20 },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-32 pb-20 px-6 flex items-center bg-dot-grid overflow-hidden"
    >
      {/* Background radial glow */}
      <div className="glow-blob w-[500px] h-[500px] bg-[#10b981] -top-20 -left-20" />
      <div className="glow-blob w-[400px] h-[400px] bg-emerald-700 -bottom-20 -right-20" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* Texts */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start text-left gap-6"
        >
          {/* Subtitle tag */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-xs font-semibold tracking-wider text-[#10b981] uppercase"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#10b981] animate-pulse"></span>
            {data.subtitle}
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] text-zinc-50"
          >
            {data.title.split(' ').map((word, idx) => {
              // Highlight the last word or specific words in mint color
              const isHighlight = idx === data.title.split(' ').length - 1 || word.toLowerCase() === 'agency' || word.toLowerCase() === 'digital';
              return (
                <span key={idx} className={isHighlight ? 'text-[#10b981] font-black' : ''}>
                  {word}{' '}
                </span>
              );
            })}
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-zinc-400 text-base sm:text-lg max-w-xl leading-relaxed"
          >
            {data.description}
          </motion.p>

          {/* Actions */}
          <motion.div variants={itemVariants} className="mt-2">
            <a href={data.buttonLink}>
              <Button
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />}
              >
                {data.buttonText}
              </Button>
            </a>
          </motion.div>
        </motion.div>

        {/* Media */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 80, damping: 15, delay: 0.4 }}
          className="w-full flex justify-center lg:justify-end"
        >
          <div className="relative group w-full max-w-[500px]">
            {/* Glowing border card backplate */}
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#10b981] to-emerald-700 opacity-20 blur-xl group-hover:opacity-40 transition-opacity duration-1000" />
            
            {/* Floating Frame */}
            <motion.div
              animate={{
                y: [0, -12, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950 p-3 shadow-2xl glass-panel shadow-[0_20px_50px_rgba(0,0,0,0.5)] cursor-grab active:cursor-grabbing"
            >
              <img
                src={data.imageUrl}
                alt="Creative Digital Agency"
                className="w-full h-[350px] sm:h-[420px] object-cover rounded-xl select-none pointer-events-none group-hover:scale-[1.02] transition-transform duration-700"
              />
              {/* Floating detail tag */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl glass-panel border border-zinc-800/80 backdrop-blur-md flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-semibold text-[#10b981] uppercase tracking-wider">Agency Work</p>
                  <p className="text-sm font-bold text-white mt-0.5">Award Winning Designs</p>
                </div>
                <div className="h-8 w-8 rounded-full bg-[#10b981] flex items-center justify-center text-black font-extrabold text-xs">
                  A+
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
