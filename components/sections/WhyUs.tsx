'use client';
import { motion } from 'motion/react';
import { Check, X } from 'lucide-react';

export function WhyUs() {
  const pains = [
    "Burning money on random tips from YouTube/Telegram scammers",
    "No risk management, no stop loss discipline",
    "Emotional trading — FOMO, panic selling",
    "Wasting hours on charts with no clear setup",
    "Zero accountability — no one to blame but yourself"
  ];

  const solutions = [
    "Institutional-grade NSE/BSE F&O signals with clear entry, target, SL",
    "Every signal includes position sizing and risk:reward ratio",
    "Rule-based setups — you execute, not guess",
    "Pre-market briefing every morning at 9:00 AM IST",
    "Active Telegram community + admin support"
  ];

  return (
    <section className="py-12 md:py-24 bg-brand-dark/50 relative">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-danger mb-4 tracking-tighter uppercase">Why 95% of Traders Lose</h2>
          <p className="text-lg text-text-secondary">And what The Capital Guru members do differently.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 relative">
          
          {/* Divider on desktop */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-brand-gold/50 to-transparent -translate-x-1/2"></div>

          {/* PAINS */}
          <div className="bg-danger/5 border border-danger/20 rounded-xl p-6 sm:p-8">
            <h3 className="text-2xl font-display font-bold text-danger mb-8 flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-danger/20 flex items-center justify-center">
                <X size={16} className="text-danger" />
              </span>
              WITHOUT TCG
            </h3>
            <ul className="space-y-6">
              {pains.map((pain, i) => (
                <motion.li 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4 items-start text-text-secondary"
                >
                  <X className="text-danger shrink-0 mt-1" size={20} />
                  <span>{pain}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Divider on mobile */}
          <div className="lg:hidden h-px w-full bg-gradient-to-r from-transparent via-brand-gold/50 to-transparent my-2"></div>

          {/* SOLUTIONS */}
          <div className="bg-brand-gold/5 border border-brand-gold/20 rounded-xl p-6 sm:p-8">
            <h3 className="text-2xl font-display font-bold text-brand-gold mb-8 flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-brand-gold/20 flex items-center justify-center">
                <Check size={16} className="text-brand-gold" />
              </span>
              WITH TCG
            </h3>
            <ul className="space-y-6">
              {solutions.map((solution, i) => (
                <motion.li 
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4 items-start text-white"
                >
                  <Check className="text-brand-gold shrink-0 mt-1" size={20} />
                  <span>{solution}</span>
                </motion.li>
              ))}
            </ul>
          </div>

        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-brand-surface border border-brand-border rounded-lg p-6 max-w-3xl mx-auto text-center"
        >
          <p className="text-sm text-text-secondary leading-relaxed">
            <strong className="text-brand-gold">SEBI DISCLAIMER:</strong> Trading in derivatives involves substantial risk. Past signal performance does not guarantee future results. Please read our full risk disclosure before subscribing.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
