import React from 'react';
import { X, User } from 'lucide-react';
import { GlassPanel } from './GlassPanel';
import { Button } from './Button';
import { ABOUT_DATA, PORTFOLIO_CONFIG } from '../../data/portfolio';
import { useFocusTrap } from '../../hooks/useFocusTrap';

export function AboutPanel({ onClose, reducedMotion }) {
  const trapRef = useFocusTrap(true);
  return (
    <div
      ref={trapRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-panel-title"
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <GlassPanel
        enableRefraction
        reducedMotion={reducedMotion}
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto p-6 md:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E9E6DF]/12 pb-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#C8F169]">
              <User className="h-3.5 w-3.5" />
              <span>Origin House // Northeast</span>
            </div>
            <h2 id="about-panel-title" className="mt-1 font-display text-2xl font-bold md:text-3xl">
              {PORTFOLIO_CONFIG.ownerName}
            </h2>
            <p className="text-sm text-[#A5B0B5]">
              {PORTFOLIO_CONFIG.primaryTitle} · {PORTFOLIO_CONFIG.secondaryTitle}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close about panel"
            className="rounded-[4px] border border-[#E9E6DF]/18 p-2 text-[#A5B0B5] hover:border-[#C8F169] hover:text-[#E9E6DF]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-5 text-sm leading-relaxed text-[#E9E6DF]/90">
          <p className="text-base text-[#E9E6DF]">{ABOUT_DATA.summary}</p>
          <p className="text-[#A5B0B5]">{ABOUT_DATA.extendedSummary}</p>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#A5B0B5]">
              Core Focus & Interests
            </h3>
            <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
              {ABOUT_DATA.interests.map((interest) => (
                <div
                  key={interest}
                  className="flex items-center gap-2 rounded-[4px] border border-[#E9E6DF]/10 bg-[#191D20] px-3 py-2 text-xs"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C8F169]" />
                  <span>{interest}</span>
                </div>
              ))}
            </div>
          </div>

          <p className="rounded-[4px] border border-[#C8F169]/25 bg-[#C8F169]/10 px-3.5 py-2.5 text-xs text-[#E9E6DF]">
            {PORTFOLIO_CONFIG.availability}
          </p>
        </div>

        <div className="mt-6 flex justify-end border-t border-[#E9E6DF]/12 pt-4">
          <Button variant="secondary" onClick={onClose}>
            Return to World
          </Button>
        </div>
      </GlassPanel>
    </div>
  );
}
