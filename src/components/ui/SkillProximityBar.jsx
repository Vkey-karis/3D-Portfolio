import React from 'react';
import { Cpu } from 'lucide-react';
import { GlassPanel } from './GlassPanel';

/**
 * Automatically displays a station's technologies on a floating glass monitor panel
 * whenever the visitor approaches one of the Tech Workshop consoles.
 */
export function SkillProximityBar({ station, reducedMotion }) {
  if (!station) return null;

  return (
    <div
      role="region"
      aria-label={`${station.title} technologies`}
      className="pointer-events-none fixed bottom-32 left-1/2 z-30 w-full max-w-2xl -translate-x-1/2 px-4 md:bottom-8"
    >
      <GlassPanel reducedMotion={reducedMotion} className="pointer-events-auto p-4 md:p-5">
        <div className="flex items-center justify-between gap-4 border-b border-[#E9E6DF]/12 pb-2.5">
          <div className="flex items-center gap-2">
            <Cpu className="h-4 w-4 text-[#C8F169]" />
            <span className="font-display text-lg font-bold tracking-wide text-[#E9E6DF]">
              {station.title}
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C8F169]">
            Live Station Readout
          </span>
        </div>

        <p className="mt-1.5 text-xs text-[#A5B0B5]">{station.subtitle}</p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {station.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-[4px] border border-[#E9E6DF]/16 bg-[#191D20] px-2.5 py-1 font-mono text-[11px] text-[#E9E6DF]"
            >
              {skill}
            </span>
          ))}
        </div>
      </GlassPanel>
    </div>
  );
}
