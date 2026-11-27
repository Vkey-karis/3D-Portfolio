import React from 'react';
import { X, Compass, ArrowUpRight } from 'lucide-react';
import { GlassPanel } from './GlassPanel';
import { Button } from './Button';
import { DISTRICTS } from '../../data/portfolio';
import { useFocusTrap } from '../../hooks/useFocusTrap';

export function WorldMapPanel({
  currentDistrictId,
  onTeleport,
  onOpenQuickView,
  onClose,
  reducedMotion,
}) {
  const trapRef = useFocusTrap(true);
  return (
    <div
      ref={trapRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-labelledby="world-map-title"
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <GlassPanel
        enableRefraction
        reducedMotion={reducedMotion}
        className="max-h-[86vh] w-full max-w-2xl overflow-y-auto p-6 md:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E9E6DF]/12 pb-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#C8F169]">
              <Compass className="h-3.5 w-3.5" />
              <span>Central Navigation Terminal</span>
            </div>
            <h2 id="world-map-title" className="mt-1 font-display text-2xl font-bold md:text-3xl">
              Island District Directory
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close world map"
            className="rounded-[4px] border border-[#E9E6DF]/18 p-2 text-[#A5B0B5] hover:border-[#C8F169] hover:text-[#E9E6DF]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {DISTRICTS.map((d) => {
            const isCurrent = d.id === currentDistrictId;
            return (
              <button
                key={d.id}
                onClick={() => {
                  onTeleport(d);
                  onClose();
                }}
                className={`group flex flex-col justify-between rounded-[4px] border p-4 text-left transition-all ${
                  isCurrent
                    ? 'border-[#C8F169] bg-[#C8F169]/10'
                    : 'border-[#E9E6DF]/12 bg-[#191D20]/80 hover:border-[#C8F169]/60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A5B0B5]">
                    {d.code} // {d.direction}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#A5B0B5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C8F169]" />
                </div>
                <div className="mt-2">
                  <div className="font-display text-lg font-semibold text-[#E9E6DF]">
                    {d.name}
                  </div>
                  <p className="mt-0.5 text-xs text-[#A5B0B5]">{d.description}</p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E9E6DF]/12 pt-4">
          <Button
            variant="outline"
            onClick={() => {
              onClose();
              onOpenQuickView('overview');
            }}
          >
            Switch to Quick View
          </Button>
          <Button variant="secondary" onClick={onClose}>
            Close Map
          </Button>
        </div>
      </GlassPanel>
    </div>
  );
}
