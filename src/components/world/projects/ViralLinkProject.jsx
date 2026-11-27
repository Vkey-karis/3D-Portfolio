import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { getTerrainHeight } from '../../../utils/movementUtils';
import { PROJECTS } from '../../../data/projects';
import { InWorldScreen } from '../InWorldScreen';

const PROJECT = PROJECTS.find((p) => p.id === 'project-virallink');

/**
 * ViralLink — Futuristic white-and-amber creator studio tower with
 * glowing cyan/lime ring, video timeline screen, and rotating AI reel.
 */
export function ViralLinkProject({ isHighlighted, reducedMotion }) {
  const reelRef = useRef();
  const y = getTerrainHeight(-36, 15);
  const accentColor = isHighlighted ? '#C8F169' : '#68e1f5';

  useFrame(({ clock }) => {
    if (reelRef.current && !reducedMotion) {
      reelRef.current.rotation.y = clock.getElapsedTime() * 0.75;
    }
  });

  return (
    <group position={[-36, y, 15]}>
      {/* Base Plinth */}
      <mesh position={[0, 0.16, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[3.0, 3.2, 0.32, 20]} />
        <meshStandardMaterial color="#cfd5d9" roughness={0.45} metalness={0.2} />
      </mesh>

      {/* Stepped Cylindrical Studio Tower */}
      <mesh position={[0, 1.5, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[2.15, 2.35, 2.4, 20]} />
        <meshStandardMaterial color="#e5e7e8" roughness={0.4} metalness={0.15} />
      </mesh>

      {/* Warm Amber Trim Band */}
      <mesh position={[0, 1.9, 0]}>
        <cylinderGeometry args={[2.28, 2.28, 0.35, 20]} />
        <meshStandardMaterial color="#d87c28" roughness={0.4} metalness={0.3} />
      </mesh>

      {/* Glowing Collar */}
      <mesh position={[0, 2.75, 0]}>
        <cylinderGeometry args={[2.4, 2.4, 0.14, 24]} />
        <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={1.1} />
      </mesh>

      {/* Upper Studio Dome */}
      <mesh position={[0, 3.35, 0]} castShadow>
        <sphereGeometry args={[1.75, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
        <meshStandardMaterial color="#dce1e4" roughness={0.35} metalness={0.2} />
      </mesh>

      {/* Video Production Screen */}
      <mesh position={[0, 1.35, 2.22]}>
        <boxGeometry args={[2.1, 1.15, 0.12]} />
        <meshStandardMaterial
          color="#101315"
          emissive={isHighlighted ? '#C8F169' : '#2d6878'}
          emissiveIntensity={0.8}
        />
      </mesh>

      {/* Rotating AI Generation Reel */}
      <mesh ref={reelRef} position={[0, 4.45, 0]}>
        <torusGeometry args={[0.55, 0.1, 10, 24]} />
        <meshStandardMaterial color="#C8F169" emissive="#C8F169" emissiveIntensity={isHighlighted ? 1.5 : 0.7} />
      </mesh>

      <InWorldScreen
        position={[2.7, 1.95, -2.7]}
        rotation={[0, (3 * Math.PI) / 4, 0]}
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
