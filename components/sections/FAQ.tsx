'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQS } from '@/lib/constants';
import { ChevronDown } from 'lucide-react';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-12 md:py-24 bg-brand-surface border-t border-brand-border">
      <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white mb-4 tracking-tighter uppercase relative inline-block">
            <span className="absolute -inset-2 bg-brand-gold blur-2xl opacity-10 rounded-full"></span>
            Questions? Answered.
          </h2>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(i * 0.1, 0.5) }}
                className={`border rounded-lg overflow-hidden transition-colors duration-300 ${isOpen ? 'border-brand-gold bg-brand-dark/50' : 'border-brand-border bg-brand-surface hover:border-brand-border/80'}`}
              >
                <button
                  className="w-full text-left px-6 py-5 flex items-center justify-between"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                >
                  <span className={`font-display font-bold text-lg pr-8 ${isOpen ? 'text-brand-gold' : 'text-white'}`}>
                    {faq.question}
                  </span>
                  <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300 ${isOpen ? 'rotate-180 bg-brand-gold/10 text-brand-gold' : 'bg-brand-muted text-text-secondary'}`}>
                    <ChevronDown size={18} />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 pt-0 text-text-secondary leading-relaxed border-t border-transparent border-t-white/5">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
