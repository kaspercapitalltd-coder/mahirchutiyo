'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { GlowButton } from '../ui/GlowButton';
import { ASSETS } from '@/lib/constants';
import Image from 'next/image';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: 'Home', href: '/' },
    { name: 'How It Works', href: '/#how-it-works' },
    { name: 'Pricing', href: '/#pricing' },
    { name: 'Results', href: '/#results' },
    { name: 'FAQ', href: '/#faq' },
  ];

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        isScrolled ? 'bg-brand-dark/90 backdrop-blur-md border-b border-brand-border h-20' : 'bg-transparent h-24'
      } flex items-center`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 sm:px-6 w-full flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-12 h-12">
            <Image src={ASSETS.logoIcon} alt="TCG Logo" fill className="object-contain" referrerPolicy="no-referrer" />
          </div>
          <div className="flex flex-col leading-none justify-center">
            <span className="font-display font-bold text-[16px] sm:text-[18px] tracking-[0.2em] text-white group-hover:text-brand-gold-light transition-colors">THE CAPITAL</span>
            <span className="font-display font-bold text-[16px] sm:text-[18px] tracking-[0.2em] text-brand-gold group-hover:text-brand-gold-light transition-colors">GURU</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
          {links.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-white/80 hover:text-brand-gold transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-2 left-1/2 w-0 h-1 bg-brand-gold transition-all duration-300 group-hover:w-1/2 group-hover:-translate-x-full rounded-full"></span>
              <span className="absolute -bottom-2 left-1/2 w-0 h-1 bg-brand-gold transition-all duration-300 group-hover:w-1/2 rounded-full"></span>
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <GlowButton href="/#pricing" size="sm">JOIN NOW</GlowButton>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-brand-surface border-b border-brand-border shadow-xl md:hidden"
          >
            <div className="flex flex-col p-6 gap-6">
              {links.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-lg font-display text-white/90 hover:text-brand-gold transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <GlowButton href="/#pricing" className="w-full mt-4" onClick={() => setIsMobileMenuOpen(false)}>
                JOIN NOW
              </GlowButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
