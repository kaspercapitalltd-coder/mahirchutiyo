'use client';
import { motion } from 'motion/react';
import { GlowButton } from '../ui/GlowButton';
import { AnimatedCounter } from '../ui/AnimatedCounter';

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center items-center overflow-hidden py-12 md:py-24 bg-brand-dark pt-32">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-gold/10 rounded-full blur-[120px] mix-blend-screen opacity-50 animate-pulse"></div>
        {/* Particle effect can go here if needed, keeping it CSS only via an overlay for now */}
      </div>

      <div className="container relative z-10 px-4 sm:px-6 mx-auto text-center flex flex-col items-center">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border-brand-gold/30 text-sm font-medium">
            <span className="text-brand-gold">⚡</span> TRUSTED BY 2,400+ ACTIVE TRADERS
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-4xl md:text-7xl lg:text-[80px] font-display font-black leading-[1.1] tracking-tight mb-6 flex flex-col items-center"
        >
          <span className="text-white drop-shadow-lg">STOP GAMBLING.</span>
          <span className="text-gradient animate-shimmer bg-[size:200%_auto] pb-2">START WINNING.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-2xl text-lg sm:text-xl text-[#A0A0A0] font-light mb-12"
        >
          Premium NSE &amp; BSE Futures &amp; Options signals — delivered to your Telegram every trading day. Our members don&apos;t hope. They execute.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-4 sm:gap-8 mb-12"
        >
          <div className="glass-card px-6 py-3 rounded-md flex flex-col items-center">
            <span className="text-2xl font-display font-bold text-white tabular-nums"><AnimatedCounter end={94.3} decimals={1} suffix="%" /></span>
            <span className="text-xs text-brand-gold uppercase tracking-widest mt-1">Signal Accuracy</span>
          </div>
          <div className="glass-card px-6 py-3 rounded-md flex flex-col items-center">
            <span className="text-2xl font-display font-bold text-white tabular-nums"><AnimatedCounter end={2.1} decimals={1} prefix="₹" suffix="Cr+" /></span>
            <span className="text-xs text-brand-gold uppercase tracking-widest mt-1">Member Profits</span>
          </div>
          <div className="glass-card px-6 py-3 rounded-md flex flex-col items-center">
            <span className="text-2xl font-display font-bold text-white">Daily</span>
            <span className="text-xs text-brand-gold uppercase tracking-widest mt-1">F&O Alerts</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col md:flex-row gap-4 sm:gap-6 w-full md:w-auto"
        >
          <GlowButton href="#pricing" size="lg" className="w-full md:w-auto h-12">VIEW PLANS →</GlowButton>
          <GlowButton href="#results" variant="secondary" size="lg" className="w-full md:w-auto h-12">SEE LIVE RESULTS</GlowButton>
        </motion.div>

      </div>
    </section>
  );
}
