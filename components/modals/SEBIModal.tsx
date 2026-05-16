'use client';
import { motion, AnimatePresence } from 'motion/react';
import { X, AlertTriangle } from 'lucide-react';
import { GlowButton } from '../ui/GlowButton';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAgree?: () => void;
}

export function SEBIModal({ isOpen, onClose, onAgree }: ModalProps) {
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
            className="fixed inset-x-0 bottom-0 sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 w-full sm:w-[600px] max-h-[90vh] bg-brand-surface border border-danger/50 sm:rounded-2xl rounded-t-2xl z-50 flex flex-col shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between p-6 border-b border-danger/20 bg-danger/10 shrink-0">
              <h3 className="text-xl font-display font-bold text-danger uppercase tracking-wider flex items-center gap-2">
                <AlertTriangle size={24} /> SEBI RISK DISCLOSURE
              </h3>
              <button onClick={onClose} className="p-2 hover:bg-danger/20 rounded-full transition-colors text-danger">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto text-sm text-white/90 space-y-6 custom-scrollbar flex-grow bg-brand-surface">
              <p className="font-bold text-base leading-relaxed text-danger">
                PLEASE READ CAREFULLY BEFORE SUBSCRIBING. TRADING IN DERIVATIVES IS HIGH RISK.
              </p>

              <ul className="space-y-4 list-disc pl-5">
                <li><strong className="text-white">NOT SEBI REGISTERED:</strong> The Capital Guru is NOT a SEBI Regd. Investment Advisor (RIA) or Research Analyst (RA). This platform operates purely for educational and informational purposes.</li>
                <li><strong className="text-white">NO FINANCIAL ADVICE:</strong> Signals and market views provided do not constitute personalized financial advice. You are solely responsible for your trading decisions.</li>
                <li><strong className="text-white">100% CAPITAL LOSS POSSIBLE:</strong> Trading Futures & Options (F&O) involves substantial risk of loss and is not suitable for all investors. You can lose your entire capital.</li>
                <li><strong className="text-white">PAST PERFORMANCE:</strong> Past results, screenshots, and testimonials are not indicative of future performance.</li>
                <li><strong className="text-white">CONSULT AN ADVISOR:</strong> We strongly recommend consulting a SEBI-registered financial advisor before making any investment or trading decisions.</li>
              </ul>

              <div className="bg-danger/5 border border-danger/20 p-4 rounded-md mt-4">
                <p className="text-text-secondary">By proceeding, you confirm that you are over 18 years of age, you understand the risks involved in F&O trading, and you will not hold The Capital Guru liable for any financial losses.</p>
              </div>
            </div>

            <div className="p-6 border-t border-white/10 bg-brand-dark/50 flex justify-end gap-4 shrink-0">
              <button 
                onClick={onClose}
                className="px-6 py-2 rounded-sm text-sm font-bold uppercase text-white hover:bg-white/5 transition-colors"
              >
                Close
              </button>
              {onAgree && (
                <button 
                  onClick={() => { onAgree(); onClose(); }}
                  className="px-6 py-2 rounded-sm text-sm font-bold uppercase tracking-wider bg-danger hover:bg-danger/90 text-white transition-colors"
                >
                  I UNDERSTAND & ACCEPT
                </button>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
