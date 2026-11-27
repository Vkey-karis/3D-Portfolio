import React from 'react';

export function Lighting({ isMobile, lowQuality = false }) {
  const lightMode = isMobile || lowQuality;
  return (
    <>
      {/* Bright Kenyan highland daylight + crisp sky fill */}
      <ambientLight intensity={0.5} color="#e6eef5" />
      <hemisphereLight args={['#cbe6ff', '#5d5342', 0.9]} />

      <directionalLight
        position={[45, 58, 35]}
        intensity={2.25}
        color="#fff6e6"
        castShadow={!lightMode}
        shadow-mapSize-width={lightMode ? 512 : 1024}
        shadow-mapSize-height={lightMode ? 512 : 1024}
        shadow-camera-near={5}
        shadow-camera-far={160}
        shadow-camera-left={-55}
        shadow-camera-right={55}
        shadow-camera-top={55}
        shadow-camera-bottom={-55}
        shadow-bias={-0.0004}
      />

      {/* Cool sky rim light from opposite horizon */}
      <directionalLight position={[-35, 25, -40]} intensity={0.5} color="#9bc9e6" />
    </>
  );
}
