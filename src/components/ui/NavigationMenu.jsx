import React from 'react';
import { Map, LayoutGrid, HelpCircle, Eye, Zap } from 'lucide-react';
import { GlassPanel } from './GlassPanel';
import { Button } from './Button';

export function NavigationMenu({
  currentDistrict,
  onOpenMap,
  onOpenQuickView,
  onToggleControlsGuide,
  reducedMotion,
  onToggleReducedMotion,
  lowQuality,
  onToggleLowQuality,
}) {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-20 flex items-center justify-between gap-3 p-3 md:p-5">
      {/* Current District Status */}
      <GlassPanel
        reducedMotion={reducedMotion}
        className="pointer-events-auto flex items-center gap-3 px-3.5 py-2"
      >
        <span className="h-2 w-2 rounded-full bg-[#C8F169]" />
        <div className="leading-tight">
          <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A5B0B5]">
            {currentDistrict?.code || '02'} // {currentDistrict?.direction || 'Center'}
          </div>
          <div className="font-display text-sm font-semibold tracking-wide text-[#E9E6DF] md:text-base">
            {currentDistrict?.name || 'Central Hub'}
          </div>
        </div>
      </GlassPanel>

      {/* Primary Actions */}
      <div className="pointer-events-auto flex items-center gap-2">
        <Button
          variant="secondary"
          size="sm"
          onClick={onToggleLowQuality}
          title={lowQuality ? 'Switch to full graphics quality' : 'Enable Lite Mode for higher FPS'}
          aria-pressed={lowQuality}
          aria-label="Toggle Lite graphics mode"
        >
          <Zap className={`h-3.5 w-3.5 ${lowQuality ? 'text-[#C8F169]' : ''}`} />
          <span className="hidden lg:inline">{lowQuality ? 'Graphics: Lite' : 'Graphics: Full'}</span>
        </Button>

        <Button
          variant="secondary"
          size="sm"
          onClick={onToggleReducedMotion}
          title={reducedMotion ? 'Enable animations' : 'Reduce motion'}
          aria-pressed={reducedMotion}
          aria-label="Toggle reduced motion"
        >
          <Eye className="h-3.5 w-3.5" />
          <span className="hidden lg:inline">{reducedMotion ? 'Motion: Off' : 'Motion: On'}</span>
        </Button>

        <Button
          variant="secondary"
          size="sm"
          onClick={onToggleControlsGuide}
          aria-label="Toggle controls guide"
          className="hidden md:inline-flex"
        >
          <HelpCircle className="h-3.5 w-3.5" />
        </Button>

        <Button variant="secondary" size="sm" onClick={onOpenMap}>
          <Map className="h-3.5 w-3.5" />
          <span>Map</span>
        </Button>

        <Button size="sm" onClick={() => onOpenQuickView('about')}>
          <LayoutGrid className="h-3.5 w-3.5" />
          <span>Quick View</span>
        </Button>
      </div>
    </header>
  );
}
