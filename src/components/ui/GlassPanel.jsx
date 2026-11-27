import React from 'react';

/**
 * Reusable architectural GlassPanel component.
 * Uses crisp backdrop-blur + subtle top specular border highlight with
 * automatic reduced-motion high-contrast fallback.
 */
export function GlassPanel({
  children,
  className = '',
  reducedMotion = false,
  enableRefraction: _enableRefraction,
  ...props
}) {
  return (
    <div
      className={`glass-surface relative rounded-[6px] border-t border-t-white/15 text-[#E9E6DF] ${
        reducedMotion ? 'bg-[#101315]/95' : ''
      } ${className}`}
      {...props}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
}
