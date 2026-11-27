import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import { getStonePaverTexture } from '../../../utils/proceduralTextures';
import { Collider } from '../Collider';
import { InWorldScreen } from '../InWorldScreen';

const DIRECTION_MARKERS = [
  { label: 'EXPERIENCE', angle: 0, pos: [0, 0, -7.2] }, // North
  { label: 'ABOUT', angle: -Math.PI / 3, pos: [6.2, 0, -3.8] }, // Northeast
  { label: 'SKILLS', angle: Math.PI / 3, pos: [-6.2, 0, -3.8] }, // Northwest
  { label: 'PROJECTS', angle: Math.PI / 2, pos: [-7.4, 0, 1.6] }, // West
  { label: 'CONTACT', angle: -Math.PI / 2, pos: [7.4, 0, 1.6] }, // East
];

const GARDEN_CORNERS = [
  [-5.2, -5.2],
  [5.2, -5.2],
  [-5.2, 5.2],
  [5.2, 5.2],
];

const ARCH_ANGLES = [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2];

export function CentralHub({ activeInteractableId, reducedMotion, lowQuality = false }) {
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();
  const coreRef = useRef();
  const isHighlighted = activeInteractableId === 'interact-central-hub';
  const stoneTex = useMemo(() => getStonePaverTexture(), []);

  useFrame(({ clock }) => {
    if (!reducedMotion) {
      const t = clock.getElapsedTime();
      if (ring1Ref.current) ring1Ref.current.rotation.y = t * 0.48;
      if (ring2Ref.current) ring2Ref.current.rotation.x = t * 0.36;
      if (ring3Ref.current) ring3Ref.current.rotation.z = -t * 0.3;
      if (coreRef.current) {
        coreRef.current.rotation.y = -t * 0.6;
        coreRef.current.position.y = 3.25 + Math.sin(t * 1.5) * 0.14;
      }
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* === MULTI-TIERED AMPHITHEATER PLAZA === */}
      {/* Outer Perimeter Stone Ring */}
      <mesh position={[0, 0.05, 0]} receiveShadow>
        <cylinderGeometry args={[10.8, 11.2, 0.1, 48]} />
        <meshStandardMaterial color="#cfd5d9" roughness={0.5} metalness={0.2} />
      </mesh>
      {/* Main Architectural Stone Deck */}
      <mesh position={[0, 0.12, 0]} receiveShadow>
        <cylinderGeometry args={[9.8, 10.1, 0.1, 48]} />
        <meshStandardMaterial map={stoneTex} color="#282f35" roughness={0.62} metalness={0.25} />
      </mesh>
      {/* Elevated Inner Sanctuary Terrace */}
      <mesh position={[0, 0.2, 0]} receiveShadow>
        <cylinderGeometry args={[4.4, 4.8, 0.12, 32]} />
        <meshStandardMaterial color="#353e45" roughness={0.5} metalness={0.35} />
      </mesh>

      {/* Recessed Glowing Concentric Channels */}
      <mesh position={[0, 0.27, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3.2, 3.45, 48]} />
        <meshStandardMaterial
          color={isHighlighted ? '#C8F169' : '#e88b2e'}
          emissive={isHighlighted ? '#C8F169' : '#e88b2e'}
          emissiveIntensity={isHighlighted ? 1.25 : 0.65}
        />
      </mesh>
      <mesh position={[0, 0.18, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[7.8, 8.05, 64]} />
        <meshStandardMaterial color="#58d4f0" emissive="#58d4f0" emissiveIntensity={0.55} />
      </mesh>

      {/* Radial Illuminated Light Channels */}
      {[0, Math.PI / 4, Math.PI / 2, (3 * Math.PI) / 4].map((angle, i) => (
        <mesh key={`radial-${i}`} position={[0, 0.175, 0]} rotation={[0, angle, 0]}>
          <boxGeometry args={[0.12, 0.02, 18.8]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? '#C8F169' : '#58d4f0'}
            emissive={i % 2 === 0 ? '#C8F169' : '#58d4f0'}
            emissiveIntensity={0.45}
          />
        </mesh>
      ))}

      {/* === GRAND CENTRAL KINETIC SPIRE === */}
      {/* Sculpted Octagonal Pedestal */}
      <mesh position={[0, 0.68, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.55, 2.05, 0.95, 8]} />
        <meshStandardMaterial color="#e8ecef" roughness={0.32} metalness={0.35} />
      </mesh>
      <mesh position={[0, 1.22, 0]} castShadow>
        <cylinderGeometry args={[1.32, 1.55, 0.18, 8]} />
        <meshStandardMaterial color="#1f252a" roughness={0.4} metalness={0.6} />
      </mesh>
      <mesh position={[0, 1.32, 0]}>
        <cylinderGeometry args={[1.36, 1.36, 0.05, 8]} />
        <meshStandardMaterial color="#e88b2e" emissive="#e88b2e" emissiveIntensity={0.95} />
      </mesh>

      {/* Obsidian Terminal Core */}
      <mesh position={[0, 1.82, 0]} castShadow>
        <cylinderGeometry args={[0.6, 0.85, 0.95, 8]} />
        <meshStandardMaterial color="#13171a" roughness={0.25} metalness={0.78} />
      </mesh>
      {/* Vertical Light Beam */}
      <mesh position={[0, 3.6, 0]}>
        <cylinderGeometry args={[0.12, 0.28, 3.4, 16]} />
        <meshStandardMaterial
          color="#C8F169"
          emissive="#C8F169"
          emissiveIntensity={0.9}
          transparent
          opacity={0.22}
        />
      </mesh>

      {/* Triple Counter-Rotating Gyroscopic Rings & Floating Crystal */}
      <group ref={coreRef} position={[0, 3.25, 0]}>
        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[1.18, 0.05, 10, 48]} />
          <meshStandardMaterial color="#C8F169" emissive="#C8F169" emissiveIntensity={1.25} />
        </mesh>
        <mesh ref={ring2Ref} rotation={[-Math.PI / 4, 0.3, 0]}>
          <torusGeometry args={[1.48, 0.035, 8, 48]} />
          <meshStandardMaterial color="#58d4f0" emissive="#58d4f0" emissiveIntensity={0.95} />
        </mesh>
        <mesh ref={ring3Ref} rotation={[0.2, Math.PI / 3, 0]}>
          <torusGeometry args={[1.76, 0.025, 8, 48]} />
          <meshStandardMaterial color="#e88b2e" emissive="#e88b2e" emissiveIntensity={0.85} />
        </mesh>
        <mesh>
          <octahedronGeometry args={[0.46, 0]} />
          <meshStandardMaterial
            color="#E9E6DF"
            emissive="#C8F169"
            emissiveIntensity={0.35}
            roughness={0.12}
            metalness={0.9}
          />
        </mesh>
      </group>

      {!lowQuality && (
        <pointLight
          position={[0, 3.3, 0]}
          color="#C8F169"
          intensity={isHighlighted ? 5.5 : 3.2}
          distance={14}
          decay={2}
        />
      )}

      {isHighlighted && (
        <InWorldScreen
          position={[0, 5.2, 0]}
          active
          width={4.2}
          height={2.4}
          eyebrow="Central Hub // Island Nexus"
          title="Victor's Digital Frontier"
          subtitle="Walk any path to explore — info appears on screens at each station"
          body="North: Career Ridge & Education · West: Projects · Northwest: Tech Workshop · Northeast: Origin House · East: Signal Station · Southeast: Socials"
          footer="Use the Island Map button below for instant fast-travel"
        />
      )}

      {/* === FOUR CARDINAL ARCHITECTURAL ARCH GATES === */}
      {ARCH_ANGLES.map((angle, i) => (
        <group key={`gate-${i}`} rotation={[0, angle, 0]}>
          {[-1.55, 1.55].map((gx, gi) => (
            <group key={`post-${gi}`} position={[gx, 0.17, -9.2]}>
              <Collider type="circle" radius={0.3} />
              <mesh position={[0, 1.55, 0]} castShadow>
                <boxGeometry args={[0.28, 3.1, 0.28]} />
                <meshStandardMaterial color="#e5eaee" roughness={0.35} metalness={0.35} />
              </mesh>
              <mesh position={[0, 3.18, 0]}>
                <boxGeometry args={[0.34, 0.12, 0.34]} />
                <meshStandardMaterial color="#e88b2e" emissive="#e88b2e" emissiveIntensity={0.9} />
              </mesh>
            </group>
          ))}
          <mesh position={[0, 3.3, -9.2]} castShadow>
            <boxGeometry args={[3.5, 0.22, 0.32]} />
            <meshStandardMaterial color="#242b30" roughness={0.4} metalness={0.6} />
          </mesh>
          <mesh position={[0, 3.44, -9.2]}>
            <boxGeometry args={[3.3, 0.05, 0.18]} />
            <meshStandardMaterial color="#58d4f0" emissive="#58d4f0" emissiveIntensity={0.8} />
          </mesh>
        </group>
      ))}

      {/* === FOUR CORNER LANDSCAPED PLANTER GARDENS === */}
      {GARDEN_CORNERS.map(([px, pz], i) => (
        <group key={`garden-${i}`} position={[px, 0.17, pz]}>
          <Collider type="circle" radius={1.25} />
          {/* Planter Rim */}
          <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[1.15, 1.25, 0.32, 8]} />
            <meshStandardMaterial color="#cfd5d9" roughness={0.55} />
          </mesh>
          <mesh position={[0, 0.33, 0]}>
            <cylinderGeometry args={[0.98, 0.98, 0.04, 8]} />
            <meshStandardMaterial color="#3b4d36" roughness={0.95} />
          </mesh>
          {/* Sculpted Ornamental Tree */}
          <mesh position={[0, 0.85, 0]} castShadow>
            <cylinderGeometry args={[0.1, 0.16, 1.05, 8]} />
            <meshStandardMaterial color="#6e4b32" roughness={0.88} />
          </mesh>
          <mesh position={[0, 1.55, 0]} castShadow>
            <icosahedronGeometry args={[0.68, 1]} />
            <meshStandardMaterial color="#6f9c46" roughness={0.78} />
          </mesh>
          <mesh position={[0.25, 1.88, -0.15]} castShadow>
            <icosahedronGeometry args={[0.42, 1]} />
            <meshStandardMaterial color="#88b856" roughness={0.78} />
          </mesh>
          {/* Warm Uplight */}
          {!lowQuality && (
            <pointLight position={[0, 0.65, 0]} color="#ffdfb0" intensity={0.9} distance={4.5} decay={2} />
          )}
        </group>
      ))}

      {/* === DIRECTIONAL DISTRICT PILLARS === */}
      {DIRECTION_MARKERS.map((m) => (
        <group key={m.label} position={m.pos} rotation={[0, m.angle, 0]}>
          <Collider type="circle" radius={0.85} />
          <mesh position={[0, 0.24, 0]} castShadow>
            <boxGeometry args={[1.85, 0.22, 0.5]} />
            <meshStandardMaterial color="#cfd5d9" roughness={0.45} metalness={0.2} />
          </mesh>
          <mesh position={[0, 0.88, 0]} castShadow>
            <boxGeometry args={[1.65, 1.12, 0.28]} />
            <meshStandardMaterial color="#1d2226" roughness={0.42} metalness={0.55} />
          </mesh>
          <mesh position={[0, 1.48, 0]}>
            <boxGeometry args={[1.7, 0.08, 0.32]} />
            <meshStandardMaterial color="#C8F169" emissive="#C8F169" emissiveIntensity={0.85} />
          </mesh>
          <Text
            position={[0, 0.94, 0.15]}
            fontSize={0.21}
            color="#E9E6DF"
            anchorX="center"
            anchorY="middle"
          >
            {m.label}
          </Text>
        </group>
      ))}
    </group>
  );
}
