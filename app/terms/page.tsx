import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export const metadata = {
  title: 'Terms & Conditions',
};

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-brand-dark pt-32 pb-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="mb-12 border-b border-brand-border pb-8">
            <h1 className="text-3xl sm:text-5xl font-display font-black text-white mb-4 uppercase tracking-tighter">Terms & Conditions</h1>
            <p className="text-text-secondary">Last Updated: May 2026</p>
          </div>

          <div className="prose prose-invert prose-brand max-w-none text-text-secondary">
            <h2 className="text-white font-display text-2xl font-bold mt-8 mb-4">1. Service Description</h2>
            <p className="mb-6">
              The Capital Guru (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) provides educational and informational Futures &amp; Options (F&amp;O) signals for the Indian stock market (NSE &amp; BSE). We do not provide personalized financial advice, portfolio management services, or guaranteed returns. All information provided through our Telegram channels, website, or other communication mediums is for educational purposes only.
            </p>

            <h2 className="text-white font-display text-2xl font-bold mt-8 mb-4">2. Subscription & Payment</h2>
            <p className="mb-6">
              Access to our premium Telegram channel requires a one-time manual payment via UPI. There is no auto-renewal system in place. Subscriptions are processed manually within 2-4 hours during our business hours (Monday to Friday, 9 AM to 6 PM IST). Payments made on weekends or public holidays will be processed on the next working day.
            </p>

            <h2 className="text-white font-display text-2xl font-bold mt-8 mb-4">3. Refund Policy (Strictly No Refunds)</h2>
            <p className="mb-6 text-brand-gold font-medium">
              Given the digital nature of our service and the immediate access to confidential trading signals upon verification, we strictly do NOT offer refunds under any circumstances. By completing your payment, you acknowledge and agree to this no-refund policy.
            </p>

            <h2 className="text-white font-display text-2xl font-bold mt-8 mb-4">4. Acceptable Use Policy</h2>
            <p className="mb-4">Your subscription grants you a single-user, non-transferable license to access our signals. You agree NOT to:</p>
            <ul className="list-disc pl-6 mb-6 space-y-2">
              <li>Forward, share, or broadcast our signals to other individuals or groups.</li>
              <li>Resell or package our information as your own.</li>
              <li>Use bots or automated scripts to scrape our Telegram channels.</li>
            </ul>
            <p className="mb-6">Violation of this policy will result in immediate termination of your account without warning and without refund.</p>

            <h2 className="text-white font-display text-2xl font-bold mt-8 mb-4">5. Limitation of Liability</h2>
            <p className="mb-6">
              You explicitly agree that The Capital Guru, its owners, analysts, and support staff shall not be held liable for any trading losses incurred while using our signals. Trading in derivatives (F&O) is inherently high-risk. You are solely responsible for your own trades, position sizing, and risk management.
            </p>

            <h2 className="text-white font-display text-2xl font-bold mt-8 mb-4">6. Governing Law</h2>
            <p className="mb-6">
              These terms and conditions are governed by and construed in accordance with the laws of India. Any disputes arising out of or in connection with these terms shall be subject to the exclusive jurisdiction of the courts in Gujarat, India.
            </p>

            <h2 className="text-white font-display text-2xl font-bold mt-8 mb-4">7. Contact Information</h2>
            <p className="mb-6">
              If you have any questions about these Terms, please contact us at:
              <br />Email: mahir@thecapitalguru.net
              <br />Telegram: @TheCapitalGuruSupport
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
