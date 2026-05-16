'use client';
import { PLANS } from '@/lib/constants';
import Link from 'next/link';

export function PlanSummary({ planId }: { planId: string }) {
  const plan = PLANS.find(p => p.id === planId);

  if (!plan) return null;

  return (
    <div className="bg-brand-surface border border-brand-border rounded-xl p-6 md:p-8 h-full flex flex-col">
      <h3 className="text-text-secondary text-sm font-bold uppercase tracking-widest mb-6">Order Summary</h3>
      
      <div className="mb-6">
        <h2 className="text-3xl font-display font-black text-brand-gold mb-2 uppercase">{plan.name}</h2>
        <div className="text-4xl font-display font-bold text-white mb-2">{plan.displayPrice}</div>
        <p className="text-brand-muted-foreground">{plan.durationLabel}</p>
        
        {plan.savings && (
          <div className="mt-3 text-sm text-success font-medium bg-success/10 inline-block px-3 py-1 rounded-full border border-success/20">
            {plan.savings}
          </div>
        )}
      </div>

      <div className="border-t border-brand-border pt-6 mb-8 flex-grow">
        <ul className="space-y-3">
          {plan.features.slice(0, 5).map((feature, idx) => (
            <li key={idx} className="flex items-start gap-3 text-sm text-white/80">
              <span className="text-brand-gold mt-1">•</span>
              <span>{feature}</span>
            </li>
          ))}
          {plan.features.length > 5 && (
            <li className="text-xs text-text-secondary italic">
              + {plan.features.length - 5} more features
            </li>
          )}
        </ul>
      </div>

      <div className="mt-auto">
        <div className="flex gap-4 justify-between items-center text-xs text-brand-muted-foreground mb-4 opacity-60 font-medium tracking-wide">
          <span>🔒 SECURE</span>
          <span>✓ VERIFIED</span>
          <span>🇮🇳 INDIAN</span>
        </div>
        <Link href="/#pricing" className="text-brand-gold hover:text-brand-gold-light text-sm font-medium transition-colors hover:underline">
          ← Change Plan
        </Link>
      </div>
    </div>
  );
}
