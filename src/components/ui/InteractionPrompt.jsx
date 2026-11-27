import React from 'react';
import { GlassPanel } from './GlassPanel';
import { Button } from './Button';

export function InteractionPrompt({ interactable, onInteract, isMobile, reducedMotion }) {
  if (!interactable) return null;

  return (
    <div className="pointer-events-none fixed bottom-32 left-1/2 z-30 -translate-x-1/2 px-4 md:bottom-10">
      <GlassPanel
        reducedMotion={reducedMotion}
        className="pointer-events-auto flex items-center gap-3 px-4 py-2.5"
      >
        <div className="flex flex-col">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A5B0B5]">
            {interactable.type}
          </span>
          <span className="text-sm font-medium text-[#E9E6DF]">{interactable.label}</span>
        </div>

        <Button size="sm" onClick={onInteract} aria-label={interactable.actionText}>
          {!isMobile && (
            <kbd className="rounded-[2px] bg-[#101315]/20 px-1.5 py-0.5 font-mono text-[11px] font-bold">
              E
            </kbd>
          )}
          <span>{interactable.actionText}</span>
        </Button>
      </GlassPanel>
    </div>
  );
}
