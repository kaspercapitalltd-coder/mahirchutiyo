import { Suspense } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PLANS } from '@/lib/constants';
import { PlanSummary } from '@/components/checkout/PlanSummary';
import { UPIPayment } from '@/components/checkout/UPIPayment';
import { OrderForm } from '@/components/checkout/OrderForm';
import { redirect } from 'next/navigation';

export const metadata = {
  title: 'Secure Checkout',
};

// We need a wrapper to use searchParams if doing standard next approach
function CheckoutContent({ planParam }: { planParam?: string }) {
  const plan = PLANS.find(p => p.id === planParam);

  if (!plan) {
    redirect('/#pricing');
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 py-12 max-w-6xl">
      <div className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-display font-black text-white mb-2 uppercase tracking-tight">Complete Your Order</h1>
        <p className="text-text-secondary">Step 2 of 2: Secure Payment & Verification</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 order-2 lg:order-1">
          <PlanSummary planId={plan.id} />
        </div>
        
        <div className="lg:col-span-8 order-1 lg:order-2">
          <UPIPayment amount={plan.displayPrice} />
          <OrderForm planId={plan.id} />
        </div>
      </div>
    </div>
  );
}

export default async function CheckoutPage({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const resolvedSearchParams = await searchParams;
  let planParam: string | undefined;

  if (typeof resolvedSearchParams?.plan === 'string') {
     planParam = resolvedSearchParams.plan;
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-brand-dark pt-24 pb-20 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[400px] bg-brand-gold/5 blur-[120px] rounded-full pointer-events-none"></div>
        <Suspense fallback={<div className="container mx-auto pt-40 text-center text-brand-gold animate-pulse">Loading checkout...</div>}>
          <CheckoutContent planParam={planParam} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
