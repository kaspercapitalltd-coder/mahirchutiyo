import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { AlertTriangle } from 'lucide-react';

export const metadata = {
  title: 'SEBI Risk Disclaimer',
};

export default function DisclaimerPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-brand-dark pt-32 pb-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="mb-12 border-b border-danger/20 pb-8 flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-3xl sm:text-5xl font-display font-black text-danger mb-4 uppercase tracking-tighter">SEBI Risk Disclosure</h1>
              <p className="text-text-secondary">Important Regulatory Information & Risk Warning</p>
            </div>
            <div className="w-16 h-16 rounded-full bg-danger/10 flex items-center justify-center shrink-0">
              <AlertTriangle className="text-danger" size={32} />
            </div>
          </div>

          <div className="prose prose-invert max-w-none text-text-secondary space-y-8">
            <div className="bg-danger/5 border border-danger/20 p-6 sm:p-8 rounded-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-danger"></div>
              <h2 className="text-white font-display text-xl font-bold mb-4 uppercase tracking-wider text-danger mt-0">
                PLEASE READ CAREFULLY. TRADING IN DERIVATIVES IS HIGH RISK.
              </h2>
              <p className="text-white/90 text-sm sm:text-base leading-relaxed mb-0">
                By accessing The Capital Guru website, Telegram channels, or utilizing any of our services, you acknowledge that you have read, understood, and agreed to the following risk disclosures.
              </p>
            </div>

            <section>
              <h3 className="text-white font-display text-2xl font-bold mb-4">1. Not SEBI Registered</h3>
              <p>
                The Capital Guru is <strong>NOT</strong> a Securities and Exchange Board of India (SEBI) Registered Investment Advisor (RIA) or Research Analyst (RA). This platform operates purely for educational and informational purposes. No content on this website or in our Telegram channels should be construed as personalized investment advice.
              </p>
            </section>

            <section>
              <h3 className="text-white font-display text-2xl font-bold mb-4">2. High Risk Warning (Futures & Options)</h3>
              <p>
                Trading in Futures and Options (F&O) involves a substantial risk of loss and is not suitable for all investors. The high degree of leverage that is often obtainable in F&O trading can work against you as well as for you. Unlike equity delivery, in F&O trading, you can lose more than your initial investment margin. <strong>You should carefully consider whether such trading is suitable for you in light of your financial condition.</strong>
              </p>
            </section>

            <section>
              <h3 className="text-white font-display text-2xl font-bold mb-4">3. No Guarantees on Performance</h3>
              <p>
                Past performance, previous signal accuracy, screenshots of profits, or testimonials are <strong>not indicative of future results</strong>. The stock market is highly volatile and unpredictable. We do not guarantee any specific returns or profit margins. Every trade signal provided carries the risk of a loss.
              </p>
            </section>

            <section>
              <h3 className="text-white font-display text-2xl font-bold mb-4">4. Educational Purpose Only</h3>
              <p>
                The chart setups, entry points, target prices, and stop-loss levels shared in our premium channel are meant to demonstrate trading strategies based on technical analysis. They are shared for educational observation. If you choose to execute real trades based on these observations, you do so entirely at your own risk.
              </p>
            </section>

            <section>
              <h3 className="text-white font-display text-2xl font-bold mb-4">5. Consultation Recommendation</h3>
              <p>
                We strongly recommend that you consult a qualified, SEBI-registered financial advisor before making any investment or trading decisions. You should only trade with risk capital—money that you can afford to lose entirely without significantly affecting your standard of living.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
