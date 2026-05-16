'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { GlowButton } from '@/components/ui/GlowButton';
import { CheckCircle2 } from 'lucide-react';

export default function SuccessPage() {
  const router = useRouter();
  const [countdown, setCountdown] = useState(60);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          router.push('/');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [router]);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-brand-dark pt-32 pb-20 relative flex items-center justify-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-success/10 via-brand-dark to-brand-dark pointer-events-none"></div>

        <div className="container mx-auto px-4 max-w-2xl relative z-10 text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", duration: 0.8 }}
            className="flex justify-center mb-6"
          >
            {/* SVG Draw Animation for Checkmark */}
            <svg className="w-32 h-32 text-success" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <motion.path 
                d="M22 11.08V12a10 10 0 1 1-5.93-9.14"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />
              <motion.path 
                d="M22 4 12 14.01l-3-3"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.5, delay: 0.8, ease: 'easeOut' }}
              />
            </svg>
          </motion.div>

          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-5xl font-display font-black text-white mb-4 uppercase tracking-tighter"
          >
            Order Submitted! <span className="text-xl inline-block -translate-y-4">🎉</span>
          </motion.h1>

          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-text-secondary mb-10"
          >
            Your payment verification is in progress.
          </motion.p>

          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="bg-brand-surface border border-brand-border rounded-xl p-6 sm:p-8 text-left mb-10 max-w-lg mx-auto shadow-2xl"
          >
            <h3 className="text-brand-gold font-bold uppercase tracking-widest mb-4 flex items-center gap-2 text-sm">
              <CheckCircle2 size={18} /> What happens next
            </h3>
            <ol className="space-y-4 text-white/90 text-sm md:text-base ml-2 border-l border-brand-border/50 pl-4 py-1">
              <li className="relative">
                <span className="absolute -left-[22px] top-1.5 w-2 h-2 rounded-full bg-brand-gold"></span>
                Our team will verify your UTR payment (Mon–Fri, 9AM–6PM IST).
              </li>
              <li className="relative">
                <span className="absolute -left-[22px] top-1.5 w-2 h-2 rounded-full bg-brand-gold"></span>
                You&apos;ll receive a Telegram message from @TheCapitalGuruBot within 2–4 hours.
              </li>
              <li className="relative">
                <span className="absolute -left-[22px] top-1.5 w-2 h-2 rounded-full bg-brand-gold"></span>
                You&apos;ll be added to the exclusive TCG signal channel.
              </li>
              <li className="relative font-medium text-brand-gold-light tracking-wide">
                <span className="absolute -left-[22px] top-1.5 w-2 h-2 rounded-full bg-brand-gold-light animate-pulse"></span>
                Start receiving daily F&O signals!
              </li>
            </ol>
          </motion.div>

          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="space-y-6"
          >
            <div className="bg-brand-muted/30 p-4 border border-brand-border rounded-lg inline-block text-sm text-text-secondary">
              Need help? Contact <a href="https://t.me/TheCapitalGuruSupport" className="text-brand-gold hover:underline">@TheCapitalGuruSupport</a> on Telegram or WhatsApp <a href="https://wa.me/919106713107" className="text-brand-gold hover:underline">+91 91067 13107</a>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <GlowButton href="https://t.me/TheCapitalGuruSupport" target="_blank">
                JOIN OUR FREE CHANNEL →
              </GlowButton>
              <GlowButton href="/" variant="secondary">
                BACK TO HOME
              </GlowButton>
            </div>

            <p className="text-xs text-text-secondary pt-4">
              Auto-redirecting to home in {countdown} seconds...
            </p>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
}
