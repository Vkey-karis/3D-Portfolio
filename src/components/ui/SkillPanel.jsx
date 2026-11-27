import React from 'react';
import { X, Cpu } from 'lucide-react';
import { GlassPanel } from './GlassPanel';
import { Button } from './Button';

export function SkillPanel({ station, onClose, reducedMotion }) {
  if (!station) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="skill-panel-title"
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <GlassPanel
        enableRefraction
        reducedMotion={reducedMotion}
        className="w-full max-w-lg p-6 md:p-7"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E9E6DF]/12 pb-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#C8F169]">
              <Cpu className="h-3.5 w-3.5" />
              <span>Tech Workshop Station</span>
            </div>
            <h2 id="skill-panel-title" className="mt-1 font-display text-2xl font-bold text-[#E9E6DF]">
              {station.title}
            </h2>
            <p className="mt-1 text-xs text-[#A5B0B5]">{station.subtitle}</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close skill panel"
            className="rounded-[4px] border border-[#E9E6DF]/18 p-2 text-[#A5B0B5] hover:border-[#C8F169] hover:text-[#E9E6DF]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {station.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-[4px] border border-[#E9E6DF]/16 bg-[#191D20] px-3 py-1.5 font-mono text-xs text-[#E9E6DF]"
            >
              {skill}
            </span>
          ))}
        </div>

        <div className="mt-6 flex justify-end border-t border-[#E9E6DF]/12 pt-4">
          <Button variant="secondary" onClick={onClose}>
            Return to Workshop
          </Button>
        </div>
      </GlassPanel>
    </div>
  );
}
