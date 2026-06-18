'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Plus } from 'lucide-react';
import Link from 'next/link';
import { ReviewData } from '../types';
import { Button } from './ui/Button';

interface ReviewsProps {
  reviews: ReviewData[];
  loading?: boolean;
}

export const Reviews: React.FC<ReviewsProps> = ({ reviews, loading }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const approvedReviews = reviews.filter((r) => r.status === 'approved');

  const handleNext = () => {
    if (approvedReviews.length <= 1) return;
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % approvedReviews.length);
  };

  const handlePrev = () => {
    if (approvedReviews.length <= 1) return;
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + approvedReviews.length) % approvedReviews.length);
  };

  // Slider animation configs
  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

  return (
    <section id="reviews" className="py-28 px-6 bg-[#030712] relative border-t border-zinc-900 overflow-hidden">
      {/* Background radial glow */}
      <div className="glow-blob w-[450px] h-[450px] bg-emerald-950/20 top-20 left-20" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Title and Descriptions */}
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/10 bg-emerald-500/5 text-xs font-semibold tracking-wider text-[#10b981] uppercase">
            Client Feedback
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Our Happy Customers Say
          </h2>
          <div className="h-0.5 w-16 bg-[#10b981] mt-1" />
        </div>

        {/* Dynamic Reviews Slider */}
        {loading ? (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/10 p-8 sm:p-12 glass-panel flex flex-col gap-6 items-center text-center animate-pulse">
            <div className="h-10 w-10 bg-zinc-800 rounded-full" />
            <div className="h-6 w-full bg-zinc-800 rounded" />
            <div className="h-4 w-2/3 bg-zinc-800 rounded" />
            <div className="h-12 w-12 bg-zinc-800 rounded-full mt-4" />
          </div>
        ) : approvedReviews.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-zinc-800 rounded-2xl bg-zinc-900/10 max-w-md mx-auto">
            <p className="text-zinc-500 text-sm mb-6">No approved reviews yet. Be the first to share your experience!</p>
            <Link href="/client-review">
              <Button variant="primary" size="sm" leftIcon={<Plus className="h-4 w-4" />}>
                Submit a Review
              </Button>
            </Link>
          </div>
        ) : (
          <div className="relative">
            {/* Quote indicator */}
            <div className="absolute top-6 left-6 text-zinc-800/40 pointer-events-none">
              <Quote className="h-20 w-20 transform -scale-x-100" />
            </div>

            {/* Content Display box */}
            <div className="min-h-[320px] flex items-center justify-center">
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.div
                  key={activeIndex}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.4, ease: 'easeInOut' }}
                  className="w-full rounded-2xl border border-zinc-850 bg-zinc-900/10 p-8 sm:p-12 glass-panel flex flex-col gap-6 items-center text-center relative z-10"
                >
                  {/* Review Message */}
                  <p className="text-zinc-300 text-base sm:text-lg italic leading-relaxed max-w-2xl mt-4">
                    "{approvedReviews[activeIndex].reviewMessage}"
                  </p>

                  {/* Profile photo and info */}
                  <div className="flex flex-col items-center gap-3 mt-4">
                    <img
                      src={approvedReviews[activeIndex].photoUrl}
                      alt={approvedReviews[activeIndex].clientName}
                      className="h-14 w-14 rounded-full object-cover border border-[#10b981] p-[2px] shadow-lg select-none pointer-events-none"
                    />
                    <div>
                      <h4 className="text-zinc-150 font-bold text-base">
                        {approvedReviews[activeIndex].clientName}
                      </h4>
                      <p className="text-zinc-500 text-xs font-semibold uppercase tracking-wider mt-0.5">
                        {approvedReviews[activeIndex].position} @ {approvedReviews[activeIndex].companyName}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Slider Navigation Controls */}
            {approvedReviews.length > 1 && (
              <div className="flex items-center justify-center gap-4 mt-8">
                <button
                  onClick={handlePrev}
                  className="h-10 w-10 rounded-full border border-zinc-800 bg-zinc-900/30 backdrop-blur text-zinc-400 hover:text-[#10b981] hover:border-zinc-700 transition-all flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <div className="flex gap-1.5">
                  {approvedReviews.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setDirection(idx > activeIndex ? 1 : -1);
                        setActiveIndex(idx);
                      }}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        idx === activeIndex ? 'w-6 bg-[#10b981]' : 'w-1.5 bg-zinc-800 hover:bg-zinc-700'
                      }`}
                    />
                  ))}
                </div>
                <button
                  onClick={handleNext}
                  className="h-10 w-10 rounded-full border border-zinc-800 bg-zinc-900/30 backdrop-blur text-zinc-400 hover:text-[#10b981] hover:border-zinc-700 transition-all flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            )}
            
            {/* Call to action */}
            <div className="text-center mt-12">
              <Link href="/client-review">
                <Button variant="outline" size="sm" leftIcon={<Plus className="h-4 w-4" />}>
                  Write Your Review
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
