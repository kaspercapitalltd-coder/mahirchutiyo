import Link from 'next/link';
import { ASSETS } from '@/lib/constants';
import Image from 'next/image';

export function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-brand-border pt-16 pb-8 text-sm">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-12 h-12">
                <Image src={ASSETS.logoIcon} alt="TCG Logo" fill className="object-contain" referrerPolicy="no-referrer" />
              </div>
              <div className="flex flex-col leading-none justify-center">
                <span className="font-display font-bold text-[16px] sm:text-[18px] tracking-[0.2em] text-white">THE CAPITAL</span>
                <span className="font-display font-bold text-[16px] sm:text-[18px] tracking-[0.2em] text-brand-gold">GURU</span>
              </div>
            </div>
            <p className="text-brand-muted-foreground text-text-secondary">India&apos;s Most Ruthless F&amp;O Signal Platform</p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4 font-display">PLATFORM</h4>
            <ul className="space-y-2 text-text-secondary">
              <li><Link href="/#how-it-works" className="hover:text-brand-gold transition-colors">How It Works</Link></li>
              <li><Link href="/#pricing" className="hover:text-brand-gold transition-colors">Pricing</Link></li>
              <li><Link href="/#results" className="hover:text-brand-gold transition-colors">Results</Link></li>
              <li><Link href="/#faq" className="hover:text-brand-gold transition-colors">FAQ</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4 font-display">LEGAL</h4>
            <ul className="space-y-2 text-text-secondary">
              <li><Link href="/terms" className="hover:text-brand-gold transition-colors">Terms & Conditions</Link></li>
              <li><Link href="/disclaimer" className="hover:text-brand-gold transition-colors">SEBI Disclaimer</Link></li>
              <li><Link href="/terms" className="hover:text-brand-gold transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-brand-gold transition-colors">Refund Policy</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4 font-display">SUPPORT</h4>
            <ul className="space-y-2 text-text-secondary">
              <li><a href="mailto:mahir@thecapitalguru.net" className="hover:text-brand-gold transition-colors">mahir@thecapitalguru.net</a></li>
              <li><a href="https://t.me/TheCapitalGuruSupport" target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition-colors">Telegram: @TheCapitalGuruSupport</a></li>
              <li><a href="https://wa.me/919106713107" target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition-colors">WhatsApp: +91 91067 13107</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-brand-border pt-8 mb-8 text-xs text-text-secondary leading-relaxed">
          <strong>IMPORTANT DISCLAIMER:</strong> The Capital Guru is an educational and informational platform. We are NOT SEBI registered investment advisors. Signals provided are for educational purposes only and do not constitute financial advice. Trading in Futures & Options involves substantial risk of loss and is not suitable for all investors. Past performance does not guarantee future results. Please consult a SEBI-registered advisor before trading. By using our services, you acknowledge and accept all associated risks.
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between text-xs text-text-secondary">
          <p>© {new Date().getFullYear()} The Capital Guru. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Made with ❤️ in India</p>
        </div>
      </div>
    </footer>
  );
}
