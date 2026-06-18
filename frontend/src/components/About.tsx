'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { AboutData } from '../types';

interface AboutProps {
  data: AboutData | null;
  loading?: boolean;
}

export const About: React.FC<AboutProps> = ({ data, loading }) => {
  if (loading || !data) {
    return (
      <section id="about" className="py-24 px-6 border-t border-zinc-900 bg-[#030712]">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="h-[400px] w-full bg-zinc-800 rounded-2xl animate-pulse" />
          <div className="flex flex-col gap-6">
            <div className="h-6 w-32 bg-zinc-800 rounded animate-pulse" />
            <div className="h-10 w-3/4 bg-zinc-800 rounded animate-pulse" />
            <div className="h-24 w-full bg-zinc-800 rounded animate-pulse" />
          </div>
        </div>
      </section>
    );
  }

  const listItems = [
    'User Experience Research',
    'Custom High-End Development',
    'Result Oriented Marketing',
    'Scalable Product Systems',
  ];

  return (
    <section id="about" className="py-28 px-6 relative border-t border-zinc-900 bg-[#030712] overflow-hidden">
      <div className="glow-blob w-[300px] h-[300px] bg-emerald-900/40 top-1/2 left-10" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* Left: Image with offset design */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', duration: 1 }}
          className="relative w-full max-w-[480px] mx-auto lg:mx-0 group"
        >
          {/* Glass background offset plate */}
          <div className="absolute top-4 -left-4 w-full h-full rounded-2xl border border-[#10b981]/20 bg-[#10b981]/5 z-0" />
          
          {/* Real image card wrapper */}
          <div className="relative rounded-2xl overflow-hidden border border-zinc-800 p-2.5 bg-zinc-950/80 backdrop-blur-md shadow-xl z-10">
            <img
              src={data.imageUrl}
              alt="About Apex Agency"
              className="w-full h-[380px] sm:h-[450px] object-cover rounded-xl group-hover:scale-[1.01] transition-transform duration-700 select-none pointer-events-none"
            />
          </div>
        </motion.div>

        {/* Right: Content details */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', duration: 1 }}
          className="flex flex-col items-start text-left gap-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/10 bg-emerald-500/5 text-xs font-semibold tracking-wider text-[#10b981] uppercase">
            Who We Are
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
            {data.title}
          </h2>

          <div className="h-0.5 w-16 bg-[#10b981]" />

          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed whitespace-pre-line">
            {data.description}
          </p>

          {/* Quick value checklist */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mt-2">
            {listItems.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2.5">
                <div className="h-5 w-5 rounded-full bg-emerald-950 border border-emerald-500/30 flex items-center justify-center text-[#10b981]">
                  <Check className="h-3 w-3" />
                </div>
                <span className="text-sm font-medium text-zinc-300">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
