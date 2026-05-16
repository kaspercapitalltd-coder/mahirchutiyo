'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { orderSchema, type OrderFormData } from '@/lib/validations';
import { TermsModal } from '../modals/TermsModal';
import { SEBIModal } from '../modals/SEBIModal';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';

export function OrderForm({ planId }: { planId: string }) {
  const router = useRouter();
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [isSebiOpen, setIsSebiOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm<OrderFormData>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      planId: planId as any,
      agreedTerms: false as any,
      agreedSebi: false as any,
    }
  });

  const onSubmit = async (data: OrderFormData) => {
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/submit-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const responseData = await res.json();

      if (!res.ok) {
        throw new Error(responseData.error || 'Submission failed');
      }

      toast.success('Order submitted successfully!');
      router.push('/success');
    } catch (error: any) {
      toast.error(error.message || 'Something went wrong. Please try again.');
      setIsSubmitting(false);
    }
  };

  const inputClass = "w-full bg-brand-dark border border-brand-border rounded-md px-4 py-3 text-white focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-colors";
  const errorClass = "text-danger text-xs mt-1 block font-medium";

  return (
    <div className="bg-[#111111] border border-brand-border rounded-xl p-6 md:p-8 mt-8">
      <TermsModal isOpen={isTermsOpen} onClose={() => setIsTermsOpen(false)} onAgree={() => setValue('agreedTerms', true, { shouldValidate: true })} />
      <SEBIModal isOpen={isSebiOpen} onClose={() => setIsSebiOpen(false)} onAgree={() => setValue('agreedSebi', true, { shouldValidate: true })} />

      <h3 className="text-xl font-display font-bold text-white mb-6 uppercase tracking-wider flex items-center gap-3">
        <span className="w-8 h-8 rounded-full bg-brand-border flex items-center justify-center text-white font-bold text-sm">2</span>
        Verify & Submit
      </h3>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm text-text-secondary mb-2 uppercase tracking-wide font-medium">Full Name (as per Bank)</label>
            <input type="text" {...register("fullName")} className={inputClass} placeholder="Rahul Sharma" />
            {errors.fullName && <span className={errorClass}>{errors.fullName.message}</span>}
          </div>
          <div>
            <label className="block text-sm text-text-secondary mb-2 uppercase tracking-wide font-medium">Email Address</label>
            <input type="email" {...register("email")} className={inputClass} placeholder="rahul@example.com" />
            {errors.email && <span className={errorClass}>{errors.email.message}</span>}
          </div>
          <div>
            <label className="block text-sm text-text-secondary mb-2 uppercase tracking-wide font-medium">Mobile Number</label>
            <div className="flex">
              <span className="bg-brand-muted border border-r-0 border-brand-border rounded-l-md px-4 py-3 text-text-secondary flex items-center">+91</span>
              <input type="tel" {...register("mobile")} className={`${inputClass} rounded-l-none`} placeholder="9876543210" maxLength={10} />
            </div>
            {errors.mobile && <span className={errorClass}>{errors.mobile.message}</span>}
          </div>
          <div>
            <label className="block text-sm text-text-secondary mb-2 uppercase tracking-wide font-medium">Telegram ID</label>
            <input type="text" {...register("telegramId")} className={inputClass} placeholder="@yourusername" />
            {errors.telegramId && <span className={errorClass}>{errors.telegramId.message}</span>}
          </div>
        </div>

        <div className="pt-4 pb-2">
          <label className="block text-sm text-brand-gold mb-2 uppercase tracking-wide font-bold">12-Digit UTR / Transaction No.</label>
          <input type="text" {...register("utrNumber")} className={`${inputClass} border-brand-gold/50 shadow-[0_0_10px_rgba(212,175,55,0.1)]`} placeholder="e.g. 301234567890" />
          <p className="text-xs text-text-secondary mt-2">Found in your UPI app payment history details.</p>
          {errors.utrNumber && <span className={errorClass}>{errors.utrNumber.message}</span>}
        </div>

        <div className="space-y-4 pt-4 border-t border-brand-border">
          <label className="flex items-start gap-3 cursor-pointer group">
            <div className="relative flex items-center mt-0.5">
              <input type="checkbox" {...register("agreedTerms")} className="peer w-5 h-5 appearance-none border border-brand-border rounded-sm bg-brand-dark checked:bg-brand-gold checked:border-brand-gold transition-colors" />
              <svg className="absolute w-4 h-4 text-brand-dark left-0.5 top-0.5 opacity-0 peer-checked:opacity-100 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </div>
            <span className="text-sm text-text-secondary group-hover:text-white transition-colors">
              I have read and agree to the <button type="button" onClick={(e) => { e.preventDefault(); setIsTermsOpen(true); }} className="text-brand-gold hover:underline">Terms & Conditions</button>, including the no-refund policy.
            </span>
          </label>
          {errors.agreedTerms && <span className={errorClass}>{errors.agreedTerms.message}</span>}

          <label className="flex items-start gap-3 cursor-pointer group">
            <div className="relative flex items-center mt-0.5">
              <input type="checkbox" {...register("agreedSebi")} className="peer w-5 h-5 appearance-none border border-brand-border rounded-sm bg-brand-dark checked:bg-danger checked:border-danger transition-colors" />
              <svg className="absolute w-4 h-4 text-white left-0.5 top-0.5 opacity-0 peer-checked:opacity-100 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </div>
            <span className="text-sm text-text-secondary group-hover:text-white transition-colors">
              I understand the <button type="button" onClick={(e) => { e.preventDefault(); setIsSebiOpen(true); }} className="text-danger hover:underline">SEBI Risk Disclaimer</button> and acknowledge F&O trading involves substantial financial risk.
            </span>
          </label>
          {errors.agreedSebi && <span className={errorClass}>{errors.agreedSebi.message}</span>}
        </div>

        <button 
          type="submit" 
          disabled={isSubmitting}
          className="w-full bg-gradient-to-r from-brand-gold-light via-brand-gold to-[#B8960C] text-brand-dark font-display font-bold text-lg py-4 rounded-md uppercase tracking-wider hover:scale-[1.01] transition-transform flex justify-center items-center gap-2 mt-6 shadow-[0_0_20px_rgba(212,175,55,0.3)] disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <><Loader2 className="animate-spin" size={24} /> Processing...</>
          ) : (
            'SUBMIT ORDER FOR VERIFICATION →'
          )}
        </button>
        <p className="text-center text-xs text-text-secondary font-medium">
          Our team will verify your payment and add you to the Telegram channel within 2–4 hours.
        </p>
      </form>
    </div>
  );
}
