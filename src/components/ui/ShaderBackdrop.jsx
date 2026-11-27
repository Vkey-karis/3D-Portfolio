import React, { Component } from 'react';
import { ShaderGradientCanvas, ShaderGradient } from '@shadergradient/react';
import { isWebGLAvailable } from '../../utils/assetUtils';

class ShaderErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

/**
 * Selective Shader Gradient backdrop used on the Landing intro and Quick View.
 * Falls back cleanly to a subtle CSS radial gradient if WebGL is unavailable or reducedMotion is on.
 */
export function ShaderBackdrop({ active = true, reducedMotion = false }) {
  const cssFallback = (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
      style={{
        background:
          'radial-gradient(circle at 20% 25%, rgba(91, 120, 87, 0.24) 0%, rgba(16, 19, 21, 0.92) 55%, #101315 100%)',
      }}
    />
  );

  if (!active || reducedMotion || !isWebGLAvailable()) {
    return cssFallback;
  }

  return (
    <ShaderErrorBoundary fallback={cssFallback}>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-45"
      >
        <ShaderGradientCanvas
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
          }}
          pixelDensity={1}
          fov={45}
        >
          <ShaderGradient
            type="plane"
            animate="on"
            uSpeed={0.18}
            uStrength={1.6}
            uDensity={1.2}
            uFrequency={4.5}
            color1="#101315"
            color2="#2c4030"
            color3="#4c6438"
            cDistance={3.6}
            cPolarAngle={115}
            cAzimuthAngle={180}
            brightness={0.85}
            grain="off"
          />
        </ShaderGradientCanvas>
      </div>
    </ShaderErrorBoundary>
  );
}
