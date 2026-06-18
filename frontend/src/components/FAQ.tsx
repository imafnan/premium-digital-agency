'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Accordion } from './ui/Accordion';
import { FaqData } from '../types';

interface FAQProps {
  faqs: FaqData[];
  loading?: boolean;
}

export const FAQ: React.FC<FAQProps> = ({ faqs, loading }) => {
  const activeFaqs = faqs.filter((f) => f.status === 'show');

  return (
    <section id="faq" className="py-28 px-6 bg-[#030712] relative border-t border-zinc-900 overflow-hidden">
      {/* Background radial glow */}
      <div className="glow-blob w-[400px] h-[400px] bg-emerald-950/15 top-1/2 left-10" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Title and Descriptions */}
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/10 bg-emerald-500/5 text-xs font-semibold tracking-wider text-[#10b981] uppercase">
            Have Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            The Most Common Questions
          </h2>
          <div className="h-0.5 w-16 bg-[#10b981] mt-1" />
          <p className="text-zinc-400 text-sm sm:text-base max-w-xl leading-relaxed mt-1">
            Find immediate answers regarding our design frameworks, development workflows, pricing models, and contract terms.
          </p>
        </div>

        {/* Dynamic Accordion list */}
        {loading ? (
          <div className="flex flex-col gap-4">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-16 w-full bg-zinc-800/40 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : activeFaqs.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-zinc-800 rounded-2xl bg-zinc-900/10 max-w-md mx-auto">
            <p className="text-zinc-500 text-sm">No FAQs posted at this moment.</p>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', duration: 0.8 }}
          >
            <Accordion items={activeFaqs.map((f) => ({ question: f.question, answer: f.answer }))} />
          </motion.div>
        )}
      </div>
    </section>
  );
};
