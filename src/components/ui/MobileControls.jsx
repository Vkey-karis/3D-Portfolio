import React, { useRef, useState } from 'react';
import { RotateCcw, RotateCw } from 'lucide-react';

/**
 * One-hand friendly virtual joystick + camera yaw nudges for mobile touch devices.
 */
export function MobileControls({ onJoystickMove, onRotateCamera, disabled }) {
  const padRef = useRef(null);
  const [knob, setKnob] = useState({ x: 0, y: 0 });
  const maxRadius = 36;

  if (disabled) return null;

  const updateFromTouch = (clientX, clientY) => {
    if (!padRef.current) return;
    const rect = padRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxRadius) {
      dx = (dx / dist) * maxRadius;
      dy = (dy / dist) * maxRadius;
    }
    setKnob({ x: dx, y: dy });
    onJoystickMove?.(dx / maxRadius, dy / maxRadius);
  };

  const reset = () => {
    setKnob({ x: 0, y: 0 });
    onJoystickMove?.(0, 0);
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-20 flex items-end justify-between px-5 md:hidden">
      {/* Virtual Joystick */}
      <div
        ref={padRef}
        role="application"
        aria-label="Movement joystick"
        onTouchStart={(e) => {
          const t = e.touches[0];
          updateFromTouch(t.clientX, t.clientY);
        }}
        onTouchMove={(e) => {
          const t = e.touches[0];
          updateFromTouch(t.clientX, t.clientY);
        }}
        onTouchEnd={reset}
        onTouchCancel={reset}
        className="pointer-events-auto relative flex h-24 w-24 touch-none items-center justify-center rounded-full border border-[#E9E6DF]/20 bg-[#101315]/75 backdrop-blur-md"
      >
        <div
          className="h-10 w-10 rounded-full border border-[#C8F169]/60 bg-[#C8F169]/25"
          style={{
            transform: `translate(${knob.x}px, ${knob.y}px)`,
          }}
        />
      </div>

      {/* Camera Rotation Nudge Buttons */}
      <div className="pointer-events-auto flex items-center gap-2">
        <button
          type="button"
          aria-label="Rotate camera left"
          onClick={() => onRotateCamera?.(-0.45)}
          className="flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#E9E6DF]/20 bg-[#101315]/80 text-[#E9E6DF] active:border-[#C8F169]"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
        <button
          type="button"
          aria-label="Rotate camera right"
          onClick={() => onRotateCamera?.(0.45)}
          className="flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#E9E6DF]/20 bg-[#101315]/80 text-[#E9E6DF] active:border-[#C8F169]"
        >
          <RotateCw className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
