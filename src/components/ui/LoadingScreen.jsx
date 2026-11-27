import React, { useEffect, useState } from 'react';
import { PORTFOLIO_CONFIG } from '../../data/portfolio';

export function LoadingScreen({ isReady, onComplete, reducedMotion }) {
  const [progress, setProgress] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (isReady && prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const cap = isReady ? 100 : 88;
        const step = isReady ? 14 : 6;
        return Math.min(cap, prev + step);
      });
    }, 45);
    return () => clearInterval(interval);
  }, [isReady]);

  useEffect(() => {
    if (progress >= 100 && isReady) {
      const timer = setTimeout(() => {
        setDismissed(true);
        onComplete?.();
      }, reducedMotion ? 80 : 350);
      return () => clearTimeout(timer);
    }
  }, [progress, isReady, onComplete, reducedMotion]);

  if (dismissed) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Victor's Digital Frontier"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#101315] px-6 transition-opacity duration-500 ${
        progress >= 100 && isReady ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="w-full max-w-md space-y-6">
        <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em] text-[#A5B0B5]">
          <span>SYS.INIT // FRONTIER</span>
          <span className="text-[#C8F169]">{progress}%</span>
        </div>

        <div>
          <h1 className="font-display text-3xl font-bold tracking-wide text-[#E9E6DF] sm:text-4xl">
            {PORTFOLIO_CONFIG.worldName}
          </h1>
          <p className="mt-1 text-sm text-[#A5B0B5]">
            {PORTFOLIO_CONFIG.ownerName} — {PORTFOLIO_CONFIG.primaryTitle}
          </p>
        </div>

        <div className="h-[3px] w-full overflow-hidden rounded-[2px] bg-[#191D20]">
          <div
            className="h-full bg-[#C8F169] transition-all duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="font-mono text-xs text-[#A5B0B5]">
          {progress < 40
            ? 'Initializing terrain & district architecture...'
            : progress < 85
              ? 'Loading interactive stations & telemetry...'
              : 'Ready for exploration.'}
        </p>
      </div>
    </div>
  );
}
