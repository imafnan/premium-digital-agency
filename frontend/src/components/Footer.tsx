'use client';

import React from 'react';
import Link from 'next/link';
import { Globe, Link as LinkIcon, Share2, ArrowUp } from 'lucide-react';
import { SettingsData, ContactInfoData } from '../types';

interface FooterProps {
  settings: SettingsData | null;
  contactInfo: ContactInfoData | null;
  loading?: boolean;
}

export const Footer: React.FC<FooterProps> = ({ settings, contactInfo, loading }) => {
  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Projects', href: '#projects' },
    { label: 'Team', href: '#team' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.substring(1);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const socialLinks = [
    { icon: <Globe className="h-4 w-4" />, url: contactInfo?.facebookLink, label: 'Facebook' },
    { icon: <LinkIcon className="h-4 w-4" />, url: contactInfo?.linkedinLink, label: 'LinkedIn' },
    { icon: <Share2 className="h-4 w-4" />, url: contactInfo?.instagramLink, label: 'Instagram' },
  ];

  return (
    <footer className="bg-[#02050d] border-t border-zinc-900 py-16 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-start relative z-10">
        {/* Column 1: Brand details (5 cols) */}
        <div className="md:col-span-5 flex flex-col gap-5 text-left">
          <Link href="/" className="flex items-center gap-1.5 cursor-pointer">
            <span className="text-xl font-extrabold tracking-wider bg-gradient-to-r from-white to-[#10b981] bg-clip-text text-transparent">
              {loading ? 'APEX' : settings?.logoText || 'APEX'}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]"></span>
          </Link>
          
          <p className="text-zinc-400 text-sm leading-relaxed max-w-sm">
            {loading
              ? 'Loading about text...'
              : settings?.aboutText ||
                'We craft high-performance websites and user-centric design interfaces for companies aiming to scale their digital solutions.'}
          </p>

          {/* Social Icons list */}
          <div className="flex gap-3 mt-2">
            {socialLinks.map(
              (soc, idx) =>
                soc.url && (
                  <a
                    key={idx}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={soc.label}
                    className="h-9 w-9 rounded-lg border border-zinc-850 bg-zinc-900/50 hover:bg-zinc-800/80 text-zinc-400 hover:text-[#10b981] hover:border-[#10b981]/30 transition-all flex items-center justify-center cursor-pointer"
                  >
                    {soc.icon}
                  </a>
                )
            )}
          </div>
        </div>

        {/* Column 2: Quick navigation (4 cols) */}
        <div className="md:col-span-4 flex flex-col gap-4 text-left">
          <h4 className="text-sm font-bold text-zinc-200 uppercase tracking-wider">Quick Navigation</h4>
          <div className="grid grid-cols-2 gap-3 mt-1">
            {quickLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-zinc-400 text-sm hover:text-[#10b981] transition-colors cursor-pointer"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Column 3: Back to top / admin links (3 cols) */}
        <div className="md:col-span-3 flex flex-col items-start md:items-end justify-between h-full min-h-[120px]">
          {/* Scroll to top */}
          <button
            onClick={handleScrollTop}
            className="h-10 px-4 gap-2 rounded-lg border border-zinc-800 bg-zinc-900/35 hover:bg-zinc-800/80 text-zinc-450 hover:text-white transition-all flex items-center cursor-pointer text-xs font-semibold"
          >
            <span>Back To Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
          
          <div className="text-zinc-500 text-xs mt-6 md:mt-0 font-medium">
            <Link href="/admin/login" className="hover:text-zinc-300 hover:underline">
              System Admin Portal
            </Link>
          </div>
        </div>
      </div>

      {/* Copyright row */}
      <div className="max-w-7xl mx-auto border-t border-zinc-900/80 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-zinc-500 text-xs">
        <p className="font-medium">
          {loading
            ? '© APEX Agency. All rights reserved.'
            : settings?.copyright || `© ${new Date().getFullYear()} APEX Creative Agency. All rights reserved.`}
        </p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-zinc-400">Privacy Policy</a>
          <a href="#" className="hover:text-zinc-400">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};
