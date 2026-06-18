'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { TeamMemberData } from '../types';
import { TeamSkeleton } from './ui/Skeleton';

interface TeamProps {
  team: TeamMemberData[];
  loading?: boolean;
}

export const Team: React.FC<TeamProps> = ({ team, loading }) => {
  const activeTeam = team.filter((m) => m.status === 'show');

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring' as const, stiffness: 90, damping: 15 },
    },
  };

  return (
    <section id="team" className="py-28 px-6 bg-[#030712] relative border-t border-zinc-900 overflow-hidden">
      {/* Background radial glow */}
      <div className="glow-blob w-[400px] h-[400px] bg-emerald-950/10 top-1/2 right-10" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Title and descriptions */}
        <div className="flex flex-col items-center text-center gap-4 mb-20">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/10 bg-emerald-500/5 text-xs font-semibold tracking-wider text-[#10b981] uppercase">
            Creative Brains
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Meet Our Creative Team Member
          </h2>
          <div className="h-0.5 w-16 bg-[#10b981] mt-1" />
          <p className="text-zinc-400 text-sm sm:text-base max-w-xl leading-relaxed mt-1">
            A diverse group of visionaries, developers, and designers working together to build premium digital assets.
          </p>
        </div>

        {/* Profiles Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <TeamSkeleton />
            <TeamSkeleton />
            <TeamSkeleton />
          </div>
        ) : activeTeam.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-zinc-800 rounded-2xl bg-zinc-900/10 max-w-md mx-auto">
            <p className="text-zinc-500 text-sm">No team members registered yet.</p>
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {activeTeam.map((member) => (
              <motion.div
                key={member._id}
                variants={itemVariants}
                whileHover={{ y: -6 }}
                className="group rounded-2xl border border-zinc-800/80 bg-zinc-950 p-3 shadow-lg glass-panel text-center relative overflow-hidden"
              >
                {/* Profile Photo Wrapper */}
                <div className="relative h-72 w-full rounded-xl overflow-hidden bg-zinc-900 mb-5">
                  <img
                    src={member.imageUrl}
                    alt={member.name}
                    className="h-full w-full object-cover rounded-xl transition-all duration-700 group-hover:scale-105 select-none pointer-events-none grayscale group-hover:grayscale-0"
                  />
                  {/* Subtle hover overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                {/* Info details */}
                <h3 className="text-lg font-bold text-zinc-100 group-hover:text-[#10b981] transition-colors">
                  {member.name}
                </h3>
                <p className="text-xs uppercase tracking-wider font-semibold text-zinc-450 mt-1 mb-2">
                  {member.position}
                </p>

                {/* Social dots placeholder */}
                <div className="flex justify-center gap-2 pb-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-zinc-800 group-hover:bg-[#10b981]/50 transition-colors"></span>
                  <span className="h-1.5 w-1.5 rounded-full bg-zinc-800 group-hover:bg-[#10b981]/70 transition-colors"></span>
                  <span className="h-1.5 w-1.5 rounded-full bg-zinc-800 group-hover:bg-[#10b981] transition-colors animate-pulse"></span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
};
