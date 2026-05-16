'use client';
import { cn } from '@/lib/utils';

interface MarqueeStripProps {
  items: string[];
  direction?: 'left' | 'right';
  className?: string;
}

export function MarqueeStrip({ items, direction = 'left', className }: MarqueeStripProps) {
  // Duplicate items to ensure seamless scrolling
  const displayItems = [...items, ...items, ...items];

  return (
    <div className={cn("overflow-hidden whitespace-nowrap bg-[#B8960C]/10 border-y border-brand-gold/20 py-3", className)}>
      <div 
        className={cn(
          "inline-block", 
          direction === 'left' ? "animate-[marquee_30s_linear_infinite]" : "animate-[marquee-reverse_30s_linear_infinite]"
        )}
      >
        {displayItems.map((item, i) => (
          <span key={i} className="inline-flex items-center mx-4 text-brand-gold font-body text-sm uppercase tracking-widest font-medium">
            <span className="w-2 h-2 rounded-full bg-brand-gold mr-3 opacity-50" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
