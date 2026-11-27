import React, { Suspense, useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { WorldScene } from './WorldScene';

/**
 * Samples frame times during the first ~2.5s of active exploration.
 * Calls onSlowDevice once if median frame time exceeds 33.3ms (< 30fps).
 */
function FrameTimeWatchdog({ active, onSlowDevice }) {
  const samplesRef = useRef([]);
  const elapsedRef = useRef(0);
  const doneRef = useRef(false);

  useFrame((_, rawDelta) => {
    if (!active || doneRef.current) return;
    elapsedRef.current += rawDelta;

    // Skip initial 0.5s shader warmup window
    if (elapsedRef.current < 0.5) return;

    samplesRef.current.push(rawDelta * 1000);
    if (elapsedRef.current >= 2.7 && samplesRef.current.length >= 15) {
      doneRef.current = true;
      const sorted = [...samplesRef.current].sort((a, b) => a - b);
      const median = sorted[Math.floor(sorted.length / 2)];
      if (median > 33.3) {
        onSlowDevice?.(median);
      }
    }
  });

  return null;
}

export function WorldCanvas({
  onReady,
  onContextLost,
  onContextRestored,
  onSlowDevice,
  isMobile,
  lowQuality = false,
  ...sceneProps
}) {
  const cleanupRef = useRef(null);
  const useLightGraphics = isMobile || lowQuality;

  useEffect(() => () => cleanupRef.current?.(), []);

  return (
    <div
      id="world-canvas-container"
      tabIndex={-1}
      aria-hidden="true"
      className="fixed inset-0 z-0 h-full w-full outline-none"
    >
      <Canvas
        shadows={!useLightGraphics}
        dpr={useLightGraphics ? [1, 1] : [1, 1.35]}
        camera={{ position: [0, 16, 48], fov: 46, near: 0.2, far: 450 }}
        gl={{
          antialias: !useLightGraphics,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
        onCreated={({ gl }) => {
          gl.shadowMap.type = THREE.PCFSoftShadowMap;

          const canvasEl = gl.domElement;
          const handleLost = (e) => {
            e.preventDefault();
            onContextLost?.();
          };
          const handleRestored = () => {
            onContextRestored?.();
          };
          canvasEl.addEventListener('webglcontextlost', handleLost, false);
          canvasEl.addEventListener('webglcontextrestored', handleRestored, false);

          cleanupRef.current = () => {
            canvasEl.removeEventListener('webglcontextlost', handleLost);
            canvasEl.removeEventListener('webglcontextrestored', handleRestored);
          };

          onReady?.();
        }}
      >
        <Suspense fallback={null}>
          <FrameTimeWatchdog
            active={Boolean(sceneProps.isExploring)}
            onSlowDevice={onSlowDevice}
          />
          <WorldScene isMobile={isMobile} lowQuality={lowQuality} {...sceneProps} />
        </Suspense>
      </Canvas>
    </div>
  );
}
