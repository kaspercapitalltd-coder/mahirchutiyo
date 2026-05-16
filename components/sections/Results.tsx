'use client';
import { motion } from 'motion/react';
import { AnimatedCounter } from '../ui/AnimatedCounter';
import { STATS } from '@/lib/constants';
import { MarqueeStrip } from '../ui/MarqueeStrip';
import { Check } from 'lucide-react';

export function Results() {
  const recentSignals = [
    { instrument: 'BankNifty 45500 CE', type: 'Intraday', entry: '320', target: '440', sl: '260', profit: '+₹3,600' },
    { instrument: 'Nifty 19800 PE', type: 'Intraday', entry: '155', target: '210', sl: '120', profit: '+₹2,750' },
    { instrument: 'Reliance 2500 CE', type: 'Positional', entry: '45', target: '80', sl: '25', profit: '+₹8,750' },
    { instrument: 'FinNifty 20200 CE', type: 'Hero Zero', entry: '15', target: '80', sl: '0', profit: '+₹5,200' },
    { instrument: 'HDFC Bank 1600 PE', type: 'Intraday', entry: '28', target: '45', sl: '18', profit: '+₹9,350' },
    { instrument: 'BankNifty 46000 PE', type: 'Intraday', entry: '410', target: '580', sl: '320', profit: '+₹5,100' },
  ];

  return (
    <section id="results" className="py-12 md:py-24 bg-brand-surface relative border-y border-brand-border">
      <div className="container mx-auto px-4 sm:px-6 relative z-10 mb-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white mb-4 tracking-tighter uppercase">The Numbers Don&apos;t Lie</h2>
          <p className="text-lg text-text-secondary">Real signals. Real profits. Screenshotted and archived.</p>
        </div>

        {/* Big Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-20">
          {STATS.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6 flex flex-col items-center justify-center text-center border-t-2 border-t-brand-gold bg-brand-dark/50"
            >
              <div className="text-3xl sm:text-4xl font-display font-black text-white mb-2">
                <AnimatedCounter end={parseFloat(stat.value)} decimals={stat.value.includes('.') ? 1 : 0} prefix={stat.prefix} suffix={stat.suffix} />
              </div>
              <div className="text-xs sm:text-sm text-text-secondary uppercase tracking-widest font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Signal Ticker */}
      <MarqueeStrip items={['BankNifty 45000 CE | +₹8,400 | ✅', 'Nifty 19500 PE | +₹5,100 | ✅', 'Reliance 2400 CE | +₹12,400 | ✅', 'FinNifty 20000 PE | +₹3,200 | ✅', 'HDFC Bank 1600 CE | +₹4,800 | ✅']} className="mb-4" />
      <MarqueeStrip items={['BankNifty 44800 PE | +₹6,200 | ✅', 'Nifty 19600 CE | +₹4,500 | ✅', 'TCS 3500 CE | +₹8,100 | ✅', 'Bajaj Finance 7000 PE | +₹15,000 | ✅', 'ICICI Bank 950 CE | +₹5,600 | ✅']} direction="right" className="mb-20" />

      {/* Recent Signal Cards */}
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentSignals.map((signal, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#18262f] rounded-lg p-5 border-l-4 border-l-success shadow-lg font-mono text-sm relative overflow-hidden"
            >
              <div className="absolute top-2 right-2 text-xs text-white/40">14:22 PM</div>
              <div className="text-brand-gold font-bold mb-3 font-display uppercase tracking-wider">{signal.instrument}</div>
              
              <div className="space-y-1.5 text-white/80 mb-4">
                <div className="flex justify-between"><span>Type:</span> <span className="text-white">{signal.type}</span></div>
                <div className="flex justify-between"><span>Entry:</span> <span className="text-white">₹{signal.entry}</span></div>
                <div className="flex justify-between"><span>Target:</span> <span className="text-success font-bold">₹{signal.target}</span></div>
                <div className="flex justify-between"><span>SL:</span> <span className="text-danger">₹{signal.sl}</span></div>
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 flex justify-between items-center bg-success/10 -mx-5 -mb-5 px-5 py-3">
                <span className="text-success font-bold flex items-center gap-1"><Check size={16}/> Target Hit</span>
                <span className="text-success font-black text-lg bg-success/20 px-2 rounded">{signal.profit}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-xs text-text-secondary max-w-3xl mx-auto">
            *Past results are not indicative of future performance. Derivatives trading involves risk. Screenshots represent typical winning trades. Losers are also logged transparently in our premium channel. Please read SEBI guidelines.
          </p>
        </div>
      </div>
    </section>
  );
}
