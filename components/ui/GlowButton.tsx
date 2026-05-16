'use client';
import { ButtonHTMLAttributes } from 'react';
import Link from 'next/link';

interface GlowButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  target?: string;
  rel?: string;
}

export function GlowButton({ href, variant = 'primary', size = 'md', className = '', target, rel, children, ...props }: GlowButtonProps) {
  const baseClasses = "inline-flex items-center justify-center font-display font-bold uppercase tracking-wider transition-all duration-300 relative group overflow-hidden min-h-[48px]";
  
  const variants = {
    primary: "bg-gradient-to-r from-brand-gold-light via-brand-gold to-[#B8960C] text-brand-dark hover:scale-[1.02] active:scale-95 shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_40px_rgba(212,175,55,0.6)] border border-brand-gold-light/50",
    secondary: "bg-transparent border border-brand-gold text-brand-gold hover:bg-brand-gold/10 hover:shadow-[0_0_20px_rgba(212,175,55,0.2)]",
    ghost: "bg-transparent text-brand-gold hover:text-brand-gold-light border-transparent hover:bg-brand-gold/5"
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg"
  };

  const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} rounded-sm ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes} target={target} rel={rel}>
        {variant === 'primary' && <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />}
        <span className="relative z-10">{children}</span>
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {variant === 'primary' && <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />}
      <span className="relative z-10 flex items-center justify-center gap-2 w-full">{children}</span>
    </button>
  );
}
