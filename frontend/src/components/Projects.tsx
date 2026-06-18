'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { ProjectData } from '../types';
import { CardSkeleton } from './ui/Skeleton';

interface ProjectsProps {
  projects: ProjectData[];
  loading?: boolean;
}

export const Projects: React.FC<ProjectsProps> = ({ projects, loading }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  const activeProjects = projects.filter((p) => p.status === 'show');
  const categories = ['All', 'Landing Page Design', 'UI/UX Design', 'Graphic Design'];

  const filteredProjects =
    selectedCategory === 'All'
      ? activeProjects
      : activeProjects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-28 px-6 bg-[#030712] relative border-t border-zinc-900 overflow-hidden">
      {/* Background Blobs */}
      <div className="glow-blob w-[500px] h-[500px] bg-emerald-950/10 bottom-10 left-10" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Title & Description */}
        <div className="flex flex-col items-center text-center gap-4 mb-14">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/10 bg-emerald-500/5 text-xs font-semibold tracking-wider text-[#10b981] uppercase">
            Creative Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Our Case Projects Study
          </h2>
          <div className="h-0.5 w-16 bg-[#10b981] mt-1" />
          <p className="text-zinc-400 text-sm sm:text-base max-w-xl leading-relaxed mt-1">
            Browse through some of our premium solutions crafted for clients across diverse industries.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#10b981] text-black shadow-[0_0_15px_-3px_rgba(16,185,129,0.4)]'
                    : 'border border-zinc-800 bg-zinc-900/20 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Dynamic Project Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <CardSkeleton />
            <CardSkeleton />
            <CardSkeleton />
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-zinc-800 rounded-2xl bg-zinc-900/10 max-w-md mx-auto">
            <p className="text-zinc-500 text-sm">No projects found in this category.</p>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ type: 'spring', duration: 0.5 }}
                  key={project._id}
                  className="group rounded-2xl border border-zinc-800/80 bg-zinc-950 p-3 shadow-xl glass-panel relative overflow-hidden"
                >
                  {/* Category bubble */}
                  <div className="absolute top-6 left-6 z-20 px-2.5 py-1 rounded-full border border-emerald-500/30 bg-black/80 text-[10px] font-bold tracking-wider text-[#10b981] uppercase backdrop-blur-md">
                    {project.category}
                  </div>

                  {/* Thumbnail Image Container */}
                  <div className="relative h-56 w-full rounded-xl overflow-hidden bg-zinc-900">
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="h-full w-full object-cover rounded-xl transition-transform duration-700 group-hover:scale-105 select-none pointer-events-none"
                    />
                    
                    {/* Hover Link Overlay */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-xs">
                      <div className="h-10 w-10 rounded-full bg-[#10b981] text-black flex items-center justify-center cursor-pointer shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-all">
                        <ExternalLink className="h-4 w-4" />
                      </div>
                    </div>
                  </div>

                  {/* Detail Texts */}
                  <div className="p-4 flex flex-col gap-2">
                    <h3 className="text-lg font-bold text-zinc-100 group-hover:text-[#10b981] transition-colors line-clamp-1">
                      {project.title}
                    </h3>
                    <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
};
