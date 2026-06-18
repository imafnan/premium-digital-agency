'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './ui/Button';

interface NavbarProps {
  logoText?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ logoText = 'APEX' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const pathname = usePathname();

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Projects', href: '#projects' },
    { label: 'Team', href: '#team' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ];

  // Check if scrolled to add blur background
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Scroll Spy logic for active links
      const scrollPosition = window.scrollY + 100;
      for (const item of navItems) {
        const id = item.href.substring(1);
        const element = document.getElementById(id);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (pathname !== '/') return; // Let next/link handle standard navigation if on review or admin pages
    
    e.preventDefault();
    setIsOpen(false);
    const id = href.substring(1);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isHome = pathname === '/';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#030712]/70 backdrop-blur-md border-b border-zinc-800/80 py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-1.5 cursor-pointer">
          <span className="text-xl font-extrabold tracking-wider bg-gradient-to-r from-white via-zinc-100 to-[#10b981] bg-clip-text text-transparent">
            {logoText}
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#10b981] animate-pulse"></span>
        </Link>

        {/* Desktop Links */}
        {isHome && (
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`text-sm tracking-wide font-medium relative py-1 transition-colors hover:text-white cursor-pointer ${
                    isActive ? 'text-[#10b981]' : 'text-zinc-400'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#10b981] rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>
        )}

        {/* Action Button */}
        <div className="hidden md:flex items-center gap-4">
          <Link href="/client-review">
            <Button variant="outline" size="sm" className="text-xs">
              Leave a Review
            </Button>
          </Link>
          <Link href="/admin/login">
            <Button variant="primary" size="sm" className="text-xs" rightIcon={<ArrowUpRight className="h-3.5 w-3.5" />}>
              Admin Panel
            </Button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-zinc-400 hover:text-white transition-colors cursor-pointer"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#030712] border-b border-zinc-800/80 backdrop-blur-lg overflow-hidden absolute top-full left-0 right-0 shadow-xl"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {isHome && (
                <div className="flex flex-col gap-4">
                  {navItems.map((item) => {
                    const isActive = activeSection === item.href.substring(1);
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        onClick={(e) => handleLinkClick(e, item.href)}
                        className={`text-base font-semibold tracking-wide border-b border-zinc-900 pb-2 ${
                          isActive ? 'text-[#10b981]' : 'text-zinc-400'
                        }`}
                      >
                        {item.label}
                      </a>
                    );
                  })}
                </div>
              )}
              <div className="flex flex-col gap-3 mt-4">
                <Link href="/client-review" onClick={() => setIsOpen(false)}>
                  <Button variant="outline" className="w-full justify-center">
                    Submit Client Review
                  </Button>
                </Link>
                <Link href="/admin/login" onClick={() => setIsOpen(false)}>
                  <Button variant="primary" className="w-full justify-center" rightIcon={<ArrowUpRight className="h-4 w-4" />}>
                    Access Admin Portal
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
