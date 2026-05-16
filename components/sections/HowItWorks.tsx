'use client';
import { motion } from 'motion/react';
import { Wallet, QrCode, MessageCircle } from 'lucide-react';

export function HowItWorks() {
  const steps = [
    {
      num: '01',
      title: 'CHOOSE YOUR PLAN',
      desc: 'Pick the plan that fits your commitment. Monthly for starters, 12 months for serious traders. All plans include full access.',
      icon: <Wallet size={32} className="text-brand-dark" />
    },
    {
      num: '02',
      title: 'PAY VIA UPI',
      desc: 'Send payment via UPI to our ID. No third-party gateway. No card details. Pure Indian simplicity. Get your UTR after payment.',
      icon: <QrCode size={32} className="text-brand-dark" />
    },
    {
      num: '03',
      title: 'SUBMIT & GET ACCESS',
      desc: 'Submit your UTR and details. Our team verifies within 2-4 hours and adds you to the exclusive TCG Telegram signal channel.',
      icon: <MessageCircle size={32} className="text-brand-dark" />
    }
  ];

  return (
    <section id="how-it-works" className="py-12 md:py-24 bg-brand-surface relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white mb-4 tracking-tighter uppercase relative inline-block">
            <span className="absolute -inset-2 bg-brand-gold blur-2xl opacity-10 rounded-full"></span>
            How It Works
          </h2>
          <p className="text-lg text-text-secondary">Join in 3 minutes. Start receiving signals within 24 hours.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 lg:gap-8 relative">
          {/* Connecting line on desktop */}
          <div className="hidden md:block absolute top-[100px] left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-transparent via-brand-gold/30 to-transparent z-0"></div>

          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.2 }}
              className="relative group p-6 sm:p-8 rounded-xl glass-card border-brand-border hover:border-brand-gold/50 transition-colors z-10"
            >
              {/* Giant background number */}
              <div className="absolute -top-6 -right-2 text-8xl font-display font-black text-white/5 select-none pointer-events-none group-hover:text-brand-gold/5 transition-colors">
                {step.num}
              </div>

              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-brand-gold-light to-[#B8960C] flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(212,175,55,0.3)]">
                {step.icon}
              </div>

              <h3 className="text-xl font-display font-bold text-white mb-4 tracking-wide">{step.title}</h3>
              <p className="text-text-secondary leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 max-w-2xl mx-auto space-y-4">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="border border-brand-gold/30 rounded-lg p-4 bg-brand-gold/5 text-center flex items-center justify-center gap-2"
          >
            <span className="text-lg">⏱</span>
            <span className="text-sm font-medium text-brand-gold">Verification Hours: Mon–Fri 9 AM to 6 PM IST | Weekend orders verified next Monday morning</span>
          </motion.div>
          
          <div className="text-center text-sm text-text-secondary">
            Questions? WhatsApp us at <a href="https://wa.me/919106713107" className="text-brand-gold hover:underline">+91 91067 13107</a> or Telegram <a href="https://t.me/TheCapitalGuruSupport" className="text-brand-gold hover:underline">@TheCapitalGuruSupport</a>
          </div>
        </div>

      </div>
    </section>
  );
}
