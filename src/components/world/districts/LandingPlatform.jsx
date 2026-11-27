import React, { useMemo } from 'react';
import { Text } from '@react-three/drei';
import { getTerrainHeight } from '../../../utils/movementUtils';
import { getStonePaverTexture } from '../../../utils/proceduralTextures';

export function LandingPlatform({ activeInteractableId, lowQuality = false }) {
  const y = getTerrainHeight(0, 31);
  const isHighlighted = activeInteractableId === 'interact-landing-welcome';
  const stoneTex = useMemo(() => getStonePaverTexture(), []);

  return (
    <group position={[0, y, 31]}>
      {/* Stepped Architectural Landing Pad */}
      <mesh position={[0, 0.1, 0]} receiveShadow>
        <boxGeometry args={[11.2, 0.2, 9.2]} />
        <meshStandardMaterial color="#20262b" roughness={0.7} metalness={0.25} />
      </mesh>
      <mesh position={[0, 0.25, 0]} receiveShadow>
        <boxGeometry args={[10, 0.14, 8]} />
        <meshStandardMaterial map={stoneTex} color="#343c42" roughness={0.62} metalness={0.2} />
      </mesh>

      {/* Perimeter Accent Trim */}
      <mesh position={[0, 0.33, 0]}>
        <boxGeometry args={[9.4, 0.04, 7.4]} />
        <meshStandardMaterial
          color={isHighlighted ? '#C8F169' : '#4a555e'}
          emissive={isHighlighted ? '#C8F169' : '#e88b2e'}
          emissiveIntensity={isHighlighted ? 0.8 : 0.18}
          roughness={0.45}
        />
      </mesh>

      {/* Arrival Gateway Arch */}
      {[-4.2, 4.2].map((px, i) => (
        <group key={i} position={[px, 0.32, -3.2]}>
          <mesh position={[0, 0.18, 0]} castShadow>
            <boxGeometry args={[0.7, 0.36, 0.7]} />
            <meshStandardMaterial color="#cfd5d9" roughness={0.45} metalness={0.2} />
          </mesh>
          <mesh position={[0, 1.85, 0]} castShadow>
            <boxGeometry args={[0.38, 3.0, 0.38]} />
            <meshStandardMaterial color="#e8ecef" roughness={0.35} metalness={0.35} />
          </mesh>
          <mesh position={[0, 3.45, 0]}>
            <boxGeometry args={[0.44, 0.16, 0.44]} />
            <meshStandardMaterial color="#C8F169" emissive="#C8F169" emissiveIntensity={1.4} />
          </mesh>
        </group>
      ))}
      {/* Overhead Arch Beam */}
      <mesh position={[0, 3.5, -3.2]} castShadow>
        <boxGeometry args={[8.8, 0.28, 0.36]} />
        <meshStandardMaterial color="#2a3136" roughness={0.4} metalness={0.6} />
      </mesh>
      <mesh position={[0, 3.68, -3.2]}>
        <boxGeometry args={[8.6, 0.06, 0.22]} />
        <meshStandardMaterial color="#e88b2e" emissive="#e88b2e" emissiveIntensity={0.8} />
      </mesh>

      {/* Welcome Stele */}
      <group position={[-2.9, 0.32, 0.5]} rotation={[0, 0.42, 0]}>
        <mesh position={[0, 0.15, 0]} castShadow>
          <boxGeometry args={[2.5, 0.3, 0.55]} />
          <meshStandardMaterial color="#cfd5d9" roughness={0.5} metalness={0.2} />
        </mesh>
        <mesh position={[0, 1.25, 0]} castShadow>
          <boxGeometry args={[2.3, 2.0, 0.28]} />
          <meshStandardMaterial color="#191D20" roughness={0.38} metalness={0.55} />
        </mesh>
        <mesh position={[0, 2.28, 0]}>
          <boxGeometry args={[2.34, 0.07, 0.32]} />
          <meshStandardMaterial color="#C8F169" emissive="#C8F169" emissiveIntensity={1.0} />
        </mesh>
        <Text
          position={[0, 1.48, 0.15]}
          fontSize={0.2}
          color="#C8F169"
          anchorX="center"
          anchorY="middle"
          maxWidth={1.95}
        >
          VICTOR KARIUKI KAMAU
        </Text>
        <Text
          position={[0, 1.05, 0.15]}
          fontSize={0.13}
          color="#E9E6DF"
          anchorX="center"
          anchorY="middle"
          maxWidth={1.95}
        >
          FULL-STACK DEVELOPER
        </Text>
      </group>

      {!lowQuality && (
        <pointLight position={[0, 3.2, -2.5]} color="#C8F169" intensity={2.2} distance={10} decay={2} />
      )}
    </group>
  );
}
