'use client';
import { useState } from 'react';
import Image from 'next/image';
import { UPI } from '@/lib/constants';
import { Copy, Check } from 'lucide-react';

export function UPIPayment({ amount }: { amount: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(UPI.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#111111] border border-brand-gold/30 rounded-xl p-6 md:p-8">
      <h3 className="text-xl font-display font-bold text-white mb-6 uppercase tracking-wider flex items-center gap-3">
        <span className="w-8 h-8 rounded-full bg-brand-gold/20 flex items-center justify-center text-brand-gold font-bold text-sm">1</span>
        Make Payment
      </h3>

      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="flex-1 space-y-4 text-sm text-white/80">
          <p className="font-medium">Please follow these steps:</p>
          <ol className="space-y-3 list-decimal pl-4">
            <li>Open GPay, PhonePe, Paytm, or any UPI app</li>
            <li>Scan the QR code OR send to our UPI ID</li>
            <li>Enter exact amount: <span className="font-bold text-danger text-lg">{amount}</span></li>
            <li>Complete payment and <strong>SAVE YOUR UTR/Transaction ID</strong> (12-digit number)</li>
          </ol>
          
          <div className="bg-danger/10 border border-danger/20 p-3 rounded-md mt-4 text-danger/90 text-xs">
            ⚠️ <strong>CRITICAL:</strong> Pay EXACT amount. Do not add any extra. One payment per order. Keep your UTR number ready for the next step.
          </div>
        </div>

        <div className="flex flex-col items-center shrink-0 w-full md:w-auto">
          <div className="w-full max-w-[250px] mx-auto aspect-square bg-white p-2 rounded-lg shadow-[0_0_20px_rgba(212,175,55,0.15)] border-2 border-brand-gold mb-4 relative flex items-center justify-center">
            {/* If the image exists, use this: */}
            <Image 
              src={UPI.qrImage} 
              alt="UPI QR Code" 
              fill 
              className="object-contain p-2 z-10" 
              referrerPolicy="no-referrer"
              onError={(e) => (e.currentTarget.style.display = 'none')}
            />
          </div>
          
          <div className="flex items-center gap-2 bg-brand-dark px-4 py-2 border border-brand-border rounded-full cursor-pointer hover:border-brand-gold/50 transition-colors" onClick={handleCopy}>
            <span className="text-sm font-medium text-brand-gold">{UPI.id}</span>
            {copied ? <Check size={14} className="text-success" /> : <Copy size={14} className="text-text-secondary" />}
          </div>
        </div>
      </div>
    </div>
  );
}
