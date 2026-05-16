'use client';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { GlowButton } from '../ui/GlowButton';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAgree?: () => void;
}

export function TermsModal({ isOpen, onClose, onAgree }: ModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 sm:p-6"
          />
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            className="fixed inset-x-0 bottom-0 sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 w-full sm:w-[600px] max-h-[90vh] bg-brand-surface border border-brand-border sm:rounded-2xl rounded-t-2xl z-50 flex flex-col shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between p-6 border-b border-white/10 bg-brand-dark/50 shrink-0">
              <h3 className="text-xl font-display font-bold text-white uppercase tracking-wider">Terms & Conditions</h3>
              <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors text-text-secondary hover:text-white">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto text-sm text-text-secondary space-y-6 custom-scrollbar flex-grow">
              <section>
                <h4 className="text-white font-bold mb-2">1. Service Description</h4>
                <p>The Capital Guru provides educational and informational Futures & Options (F&O) signals for the Indian stock market (NSE & BSE). We do not provide personalized financial advice or portfolio management services.</p>
              </section>

              <section>
                <h4 className="text-white font-bold mb-2">2. Subscription & Payment</h4>
                <p>Access requires a one-time manual payment via UPI. There is no auto-renewal. Subscriptions are processed manually within 2-4 hours during business days (Mon-Fri, 9 AM - 6 PM IST).</p>
              </section>

              <section>
                <h4 className="text-white font-bold mb-2">3. Refund Policy</h4>
                <p className="text-brand-gold font-medium">Given the digital nature of our service and immediate access to confidential signals upon verification, we strictly do NOT offer refunds under any circumstances.</p>
              </section>

              <section>
                <h4 className="text-white font-bold mb-2">4. Acceptable Use</h4>
                <p>Your subscription is for individual use only. Forwarding, sharing, reselling, or reproducing our signals will result in immediate termination of your account without warning or refund.</p>
              </section>

              <section>
                <h4 className="text-white font-bold mb-2">5. Limitation of Liability</h4>
                <p>You agree that The Capital Guru and its team shall not be held liable for any trading losses incurred while using our signals. Trading is inherently risky.</p>
              </section>
            </div>

            <div className="p-6 border-t border-white/10 bg-brand-dark/50 flex justify-end gap-4 shrink-0">
              <button 
                onClick={onClose}
                className="px-6 py-2 rounded-sm text-sm font-bold uppercase text-white hover:bg-white/5 transition-colors"
              >
                Close
              </button>
              {onAgree && (
                <GlowButton onClick={() => { onAgree(); onClose(); }} size="sm">
                  I AGREE
                </GlowButton>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
