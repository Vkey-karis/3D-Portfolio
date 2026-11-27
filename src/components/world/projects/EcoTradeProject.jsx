import React from 'react';
import { getTerrainHeight } from '../../../utils/movementUtils';
import { PROJECTS } from '../../../data/projects';
import { InWorldScreen } from '../InWorldScreen';

const PROJECT = PROJECTS.find((p) => p.id === 'project-ecotrade');

/**
 * EcoTrade — Futuristic white-and-amber stepped cylindrical marketplace pavilion
 * with cyan/lime collar lighting and refurbished device display kiosks.
 */
export function EcoTradeProject({ isHighlighted }) {
  const y = getTerrainHeight(-24, 0);
  const accentColor = isHighlighted ? '#C8F169' : '#68e1f5';

  return (
    <group position={[-24, y, 0]}>
      {/* Base Plinth */}
      <mesh position={[0, 0.16, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[3.1, 3.3, 0.32, 20]} />
        <meshStandardMaterial color="#cfd5d9" roughness={0.45} metalness={0.2} />
      </mesh>

      {/* Lower Cylindrical Pavilion */}
      <mesh position={[0, 1.35, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[2.3, 2.45, 2.1, 20]} />
        <meshStandardMaterial color="#e5e7e8" roughness={0.4} metalness={0.15} />
      </mesh>

      {/* Amber Band */}
      <mesh position={[0, 1.1, 0]}>
        <cylinderGeometry args={[2.42, 2.42, 0.32, 20]} />
        <meshStandardMaterial color="#d87c28" roughness={0.4} metalness={0.3} />
      </mesh>

      {/* Glowing Cyan/Lime Collar Ring */}
      <mesh position={[0, 2.45, 0]}>
        <cylinderGeometry args={[2.55, 2.55, 0.14, 24]} />
        <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={1.1} />
      </mesh>

      {/* Upper Domed Cap */}
      <mesh position={[0, 3.1, 0]} castShadow>
        <sphereGeometry args={[1.95, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
        <meshStandardMaterial color="#dce1e4" roughness={0.35} metalness={0.2} />
      </mesh>

      {/* Glass Portal Entrance */}
      <mesh position={[0, 1.15, 2.32]}>
        <boxGeometry args={[1.5, 1.7, 0.25]} />
        <meshStandardMaterial color="#1b3038" emissive="#2a5a68" emissiveIntensity={0.5} metalness={0.7} />
      </mesh>

      {/* Refurbished Device Display Kiosks */}
      {[-1.5, 1.5].map((kx, i) => (
        <mesh key={i} position={[kx, 0.8, 2.15]} castShadow>
          <boxGeometry args={[0.55, 1.0, 0.45]} />
          <meshStandardMaterial color="#252c31" roughness={0.4} metalness={0.5} />
        </mesh>
      ))}

      <InWorldScreen
        position={[-2.05, 1.95, 3.2]}
        rotation={[0, -0.574, 0]}
        billboard={false}
        stand
        active={isHighlighted}
        eyebrow={PROJECT.category}
        title={PROJECT.shortTitle || PROJECT.title}
        subtitle={PROJECT.shortDescription}
        body={PROJECT.problemSolved}
        bullets={PROJECT.achievements}
        footer={PROJECT.technologies.join(' · ')}
      />
    </group>
  );
}
