'use client';

import React from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { ServiceData } from '../types';
import { ServiceSkeleton } from './ui/Skeleton';

interface ServicesProps {
  services: ServiceData[];
  loading?: boolean;
}

// Icon helper mapping text labels from DB into Lucide elements
export const getIconComponent = (iconName: string, className: string = 'h-6 w-6') => {
  const IconComponent = (LucideIcons as any)[iconName] || LucideIcons.Layers;
  return <IconComponent className={className} />;
};

export const Services: React.FC<ServicesProps> = ({ services, loading }) => {
  const activeServices = services.filter((s) => s.status === 'show');

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring' as const, stiffness: 100, damping: 20 },
    },
  };

  return (
    <section id="services" className="py-28 px-6 bg-[#030712] relative border-t border-zinc-900 overflow-hidden">
      {/* Background Blobs */}
      <div className="glow-blob w-[400px] h-[400px] bg-emerald-950/20 top-20 right-20" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Title */}
        <div className="flex flex-col items-center text-center gap-4 mb-20">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/10 bg-emerald-500/5 text-xs font-semibold tracking-wider text-[#10b981] uppercase">
            Our Expertise
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Explorative Services We're Offering
          </h2>
          <div className="h-0.5 w-16 bg-[#10b981] mt-1" />
          <p className="text-zinc-400 text-sm sm:text-base max-w-xl leading-relaxed mt-1">
            We deliver state-of-the-art experiences utilizing high-performance tech stacks, premium interfaces, and clean architectures.
          </p>
        </div>

        {/* Dynamic Service Cards */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceSkeleton />
            <ServiceSkeleton />
            <ServiceSkeleton />
          </div>
        ) : activeServices.length === 0 ? (
          <div className="text-center py-12 border border-dashed border-zinc-800 rounded-2xl bg-zinc-900/10 max-w-md mx-auto">
            <p className="text-zinc-500 text-sm">No services listed at the moment.</p>
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {activeServices.map((service) => (
              <motion.div
                key={service._id}
                variants={cardVariants}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="group relative rounded-2xl border border-zinc-800/80 bg-zinc-900/10 p-8 glass-panel glass-panel-hover"
              >
                {/* Accent glow on hover */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#10b981]/5 to-transparent rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity" />

                {/* Icon Wrapper */}
                <div className="h-12 w-12 rounded-xl bg-zinc-950/80 border border-zinc-800/80 flex items-center justify-center text-[#10b981] shadow-lg group-hover:border-[#10b981]/40 group-hover:text-emerald-300 transition-colors">
                  {getIconComponent(service.icon, 'h-5 w-5 text-current')}
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-zinc-100 mt-6 group-hover:text-[#10b981] transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-zinc-400 text-sm leading-relaxed mt-3 group-hover:text-zinc-300 transition-colors">
                  {service.description}
                </p>

                {/* Learn More link spacer (Premium detail) */}
                <div className="mt-6 flex items-center gap-1 text-xs font-semibold text-[#10b981]/70 group-hover:text-[#10b981] transition-colors cursor-pointer">
                  <span>Explore Solutions</span>
                  <LucideIcons.ArrowRight className="h-3 w-3 translate-y-[0.5px] group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
};
