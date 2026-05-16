'use client';
import { useEffect, useState } from 'react';

export function CountdownTimer({ targetHour = 24 }: { targetHour?: number }) {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    let timer: NodeJS.Timeout;

    const calculateTimeLeft = () => {
      const now = new Date();
      // target is today at targetHour:00:00
      const target = new Date();
      target.setHours(targetHour, 0, 0, 0);
      
      if (now > target) {
        target.setDate(target.getDate() + 1);
      }
      
      const difference = target.getTime() - now.getTime();
      
      return {
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60)
      };
    };

    const updateTimer = () => {
      setTimeLeft(calculateTimeLeft());
    };

    updateTimer(); // Initial call
    timer = setInterval(updateTimer, 1000);

    return () => clearInterval(timer);
  }, [targetHour]);

  const pad = (num: number) => num.toString().padStart(2, '0');

  return (
    <div className="flex items-center gap-2 text-danger font-display font-bold text-2xl sm:text-3xl animate-pulse">
      <div className="bg-brand-surface border border-danger/30 rounded-md px-3 py-2 min-w-[60px] text-center">
        {pad(timeLeft.hours)}
      </div>
      <span>:</span>
      <div className="bg-brand-surface border border-danger/30 rounded-md px-3 py-2 min-w-[60px] text-center">
        {pad(timeLeft.minutes)}
      </div>
      <span>:</span>
      <div className="bg-brand-surface border border-danger/30 rounded-md px-3 py-2 min-w-[60px] text-center">
        {pad(timeLeft.seconds)}
      </div>
    </div>
  );
}
