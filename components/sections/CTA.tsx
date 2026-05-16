'use client';
import { motion } from 'motion/react';
import { CountdownTimer } from '../ui/CountdownTimer';
import { GlowButton } from '../ui/GlowButton';
import { ShieldCheck, Zap, Lock, IndianRupee } from 'lucide-react';

export function CTA() {
  return (
    <section className="py-12 md:py-24 relative overflow-hidden bg-gradient-to-br from-[#0A0A0A] to-[#1A1200] border-t border-brand-gold/20">
      
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')] opacity-5 mix-blend-overlay pointer-events-none"></div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="flex justify-center mb-8">
            <CountdownTimer />
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-black text-white mb-6 tracking-tighter uppercase leading-tight drop-shadow-xl">
            Your Last Chance To <br className="hidden md:block"/> Join At This Price
          </h2>
          
          <p className="text-xl md:text-2xl text-[#E0B85E] font-medium mb-12 max-w-2xl mx-auto drop-shadow-md">
            Every day you wait is another day of losses that could have been profits.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-16">
            <GlowButton href="/checkout?plan=12months" size="lg" className="w-full sm:w-auto text-lg sm:text-xl py-5 px-10">
              JOIN 12 MONTHS (BEST VALUE)
            </GlowButton>
            <GlowButton href="/checkout?plan=monthly" variant="secondary" size="lg" className="w-full sm:w-auto">
              TRY 1 MONTH
            </GlowButton>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center max-w-3xl mx-auto">
            <div className="flex flex-col items-center gap-2">
              <Lock size={24} className="text-brand-gold mb-1" />
              <span className="text-sm text-white/80 font-medium">Secure Payment</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Zap size={24} className="text-brand-gold mb-1" />
              <span className="text-sm text-white/80 font-medium">Instant Telegram</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <IndianRupee size={24} className="text-brand-gold mb-1" />
              <span className="text-sm text-white/80 font-medium">Indian Platform</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <ShieldCheck size={24} className="text-brand-gold mb-1" />
              <span className="text-sm text-white/80 font-medium">24hr Verification</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
