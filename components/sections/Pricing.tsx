'use client';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { PLANS, ASSETS } from '@/lib/constants';
import { GlowButton } from '../ui/GlowButton';
import { AnimatedCounter } from '../ui/AnimatedCounter';
import Image from 'next/image';

export function Pricing() {
  return (
    <section id="pricing" className="py-12 md:py-24 bg-brand-dark relative">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white mb-4 tracking-tighter uppercase relative inline-block">
            <span className="absolute -inset-2 bg-brand-gold blur-2xl opacity-10 rounded-full"></span>
            Choose Your Edge
          </h2>
          <p className="text-lg text-text-secondary">Every plan. Every signal. Zero fluff.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto items-center">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.15 }}
              className={`relative rounded-2xl glass-card flex flex-col p-8 ${
                plan.popular 
                  ? 'border-brand-gold shadow-[0_0_30px_rgba(212,175,55,0.15)] z-10 lg:scale-[1.05] animate-glow-pulse bg-brand-surface/95' 
                  : 'border-brand-border/50 lg:scale-100 hover:border-brand-border transition-colors'
              }`}
            >
              {plan.badge && (
                <div className={`absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 text-xs font-bold uppercase tracking-widest rounded-full ${
                  plan.popular ? 'bg-gradient-gold text-brand-dark shadow-[0_0_15px_rgba(212,175,55,0.5)]' : 'bg-white text-brand-dark'
                }`}>
                  {plan.badge}
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl font-display font-bold text-white mb-4">{plan.name}</h3>
                <div className="flex items-center justify-center gap-1 items-baseline">
                  <span className="text-4xl lg:text-5xl font-display font-black text-brand-gold">
                    <AnimatedCounter end={plan.price} duration={1500} prefix="₹" />
                  </span>
                  <span className="text-text-secondary">/{plan.duration.split(' ')[1].toLowerCase()}</span>
                </div>
                {plan.savings ? (
                  <div className="mt-2 text-sm text-success font-medium bg-success/10 inline-block px-3 py-1 rounded-full border border-success/20">
                    {plan.savings}
                  </div>
                ) : (
                  <div className="mt-2 h-7"></div>
                )}
                <div className="mt-3 text-sm text-text-secondary px-4 py-1.5 rounded-full bg-brand-muted inline-block">
                  Just ₹{plan.perDay}/day
                </div>
              </div>

              <div className="flex-grow">
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-white/90">
                      <Check className="text-brand-gold shrink-0 mt-0.5" size={18} />
                      <span className="leading-snug">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto">
                <GlowButton 
                  href={`/checkout?plan=${plan.id}`} 
                  variant={plan.popular ? 'primary' : 'secondary'} 
                  className="w-full"
                >
                  GET STARTED →
                </GlowButton>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center max-w-2xl mx-auto space-y-6">
          <p className="text-sm text-text-secondary">
            All prices are inclusive. No hidden charges. No auto-renewal. One-time manual payment.
          </p>
          <div className="flex justify-center items-center gap-4 text-text-secondary font-display font-bold uppercase text-sm tracking-wider opacity-60 flex-wrap">
            <span>UPI</span> &bull; 
            <div className="w-8 h-8 relative grayscale hover:grayscale-0 transition-all opacity-80 hover:opacity-100">
              <Image src={ASSETS.gPayIcon} alt="Google Pay" fill className="object-contain" referrerPolicy="no-referrer" />
            </div>
            &bull;
            <div className="w-8 h-8 relative grayscale hover:grayscale-0 transition-all opacity-80 hover:opacity-100">
              <Image src={ASSETS.phonePeIcon} alt="PhonePe" fill className="object-contain" referrerPolicy="no-referrer" />
            </div>
            &bull;
            <div className="w-8 h-8 relative grayscale hover:grayscale-0 transition-all opacity-80 hover:opacity-100">
              <Image src={ASSETS.paytmIcon} alt="Paytm" fill className="object-contain" referrerPolicy="no-referrer" />
            </div>
            &bull; <span>BHIM</span>
          </div>
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="inline-flex py-1.5 px-4 bg-danger/10 text-danger border border-danger/20 rounded-full text-sm font-medium animate-pulse"
          >
            🔥 Only 47 seats remaining this month
          </motion.div>
        </div>
      </div>
    </section>
  );
}
