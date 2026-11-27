import React from 'react';
import { getTerrainHeight } from '../../../utils/movementUtils';
import { PROJECTS } from '../../../data/projects';
import { InWorldScreen } from '../InWorldScreen';

const PROJECT = PROJECTS.find((p) => p.id === 'project-proboost');

/**
 * ProBoost — Futuristic white-and-amber architectural career engine
 * with cyan/lime ring collar and glowing career-progress columns.
 */
export function ProBoostProject({ isHighlighted }) {
  const y = getTerrainHeight(-24, 17);
  const accentColor = isHighlighted ? '#C8F169' : '#68e1f5';

  return (
    <group position={[-24, y, 17]}>
      {/* Base Plinth */}
      <mesh position={[0, 0.16, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[3.0, 3.2, 0.32, 20]} />
        <meshStandardMaterial color="#cfd5d9" roughness={0.45} metalness={0.2} />
      </mesh>

      {/* Main Architectural Core */}
      <mesh position={[0, 1.55, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[2.15, 2.35, 2.5, 20]} />
        <meshStandardMaterial color="#e5e7e8" roughness={0.4} metalness={0.15} />
      </mesh>

      {/* Amber Band */}
      <mesh position={[0, 0.95, 0]}>
        <cylinderGeometry args={[2.35, 2.35, 0.32, 20]} />
        <meshStandardMaterial color="#d87c28" roughness={0.4} metalness={0.3} />
      </mesh>

      {/* Glowing Cyan/Lime Collar */}
      <mesh position={[0, 2.85, 0]}>
        <cylinderGeometry args={[2.45, 2.45, 0.14, 24]} />
        <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={1.1} />
      </mesh>

      {/* Upper Observatory Dome */}
      <mesh position={[0, 3.45, 0]} castShadow>
        <sphereGeometry args={[1.8, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
        <meshStandardMaterial color="#dce1e4" roughness={0.35} metalness={0.2} />
      </mesh>

      {/* Career Progress Bars */}
      {[-0.75, 0, 0.75].map((bx, i) => (
        <mesh key={i} position={[bx, 1.15 + i * 0.28, 2.25]}>
          <boxGeometry args={[0.4, 0.9 + i * 0.45, 0.14]} />
          <meshStandardMaterial
            color="#C8F169"
            emissive="#C8F169"
            emissiveIntensity={isHighlighted ? 1.2 : 0.55}
          />
        </mesh>
      ))}

      <InWorldScreen
        position={[-2.05, 1.95, -3.2]}
        rotation={[0, -2.567, 0]}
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
