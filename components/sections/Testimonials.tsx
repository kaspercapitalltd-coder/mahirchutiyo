'use client';
import { motion } from 'motion/react';
import { Star } from 'lucide-react';

export function Testimonials() {
  const testimonials = [
    {
      name: "Arjun Mehta",
      location: "Mumbai",
      quote: "First month I made back 3x my subscription cost. The pre-market briefing alone is worth it.",
      duration: "Member since 6 months",
      initials: "AM"
    },
    {
      name: "Pooja Sharma",
      location: "Delhi",
      quote: "I was hesitant at first but the accuracy is real. Clear SL and targets on every call.",
      duration: "Member since 3 months",
      initials: "PS"
    },
    {
      name: "Ravi Krishnan",
      location: "Hyderabad",
      quote: "Left 3 fake Telegram channels and joined TCG. No comparison. These guys are serious.",
      duration: "Member since 11 months",
      initials: "RK"
    },
    {
      name: "Sneha Patel",
      location: "Ahmedabad",
      quote: "As a working professional I don't have time to watch charts. TCG signals let me trade part-time.",
      duration: "Member since 4 months",
      initials: "SP"
    },
    {
      name: "Karan Singh",
      location: "Pune",
      quote: "₹19,999 yearly membership recovered in first month. No brainer now in retrospect.",
      duration: "Member since 1 year",
      initials: "KS"
    },
    {
      name: "Deepak Verma",
      location: "Surat",
      quote: "Direct, no BS signals. Entry and SL are always clear. Execution is easy.",
      duration: "Member since 5 months",
      initials: "DV"
    }
  ];

  return (
    <section className="py-12 md:py-24 bg-brand-dark relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-brand-gold/5 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white mb-4 tracking-tighter uppercase">Members Who Stopped Losing</h2>
          <p className="text-lg text-text-secondary">From confused retail traders to consistent profit-takers.</p>
        </div>

        {/* CSS Scroll Snap Carousel */}
        <div className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar gap-6 pb-8 -mx-4 px-4 sm:px-0 sm:mx-0">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(i * 0.1, 0.5) }}
              className="flex-none w-[85%] sm:w-[350px] snap-center glass-card p-6 rounded-xl border border-brand-border hover:border-brand-gold/30 transition-colors flex flex-col h-full"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-gold to-brand-muted flex items-center justify-center font-display font-bold text-brand-dark shrink-0">
                  {t.initials}
                </div>
                <div>
                  <h4 className="text-white font-bold font-display">{t.name}</h4>
                  <p className="text-xs text-text-secondary">{t.location}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} size={14} className="fill-brand-gold text-brand-gold" />
                ))}
              </div>

              <p className="text-white/90 text-sm leading-relaxed mb-6 flex-grow">
                &quot;{t.quote}&quot;
              </p>

              <div className="mt-auto">
                <span className="text-[10px] uppercase tracking-widest text-brand-gold/80 font-medium px-2 py-1 bg-brand-gold/10 rounded-full border border-brand-gold/20">
                  {t.duration}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
