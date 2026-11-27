import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Billboard, Text } from '@react-three/drei';
import { getTerrainHeight } from '../../../utils/movementUtils';
import { getConcreteTexture, getStonePaverTexture } from '../../../utils/proceduralTextures';
import { CONTACT_DATA } from '../../../data/contact';
import { PORTFOLIO_CONFIG } from '../../../data/portfolio';
import { InWorldScreen } from '../InWorldScreen';

const MAST_STRUT_ANGLES = [Math.PI / 4, (3 * Math.PI) / 4, (5 * Math.PI) / 4, (7 * Math.PI) / 4];

/**
 * Signal Station — Contact & CV Outpost (East)
 * Realistic coastal communications rotunda with concrete/stone textures,
 * glass observation bays, steel lattice mast, parabolic satellite dish,
 * animated signal pulse rings, and West-facing CV/Contact terminal kiosk.
 */
export function SignalStation({ activeInteractableId, reducedMotion, lowQuality = false }) {
  const dishRef = useRef();
  const pulseRing1Ref = useRef();
  const pulseRing2Ref = useRef();
  const y = getTerrainHeight(28, 8);
  const isHighlighted = activeInteractableId === 'interact-signal-station';

  const concreteTex = useMemo(() => getConcreteTexture(), []);
  const stoneTex = useMemo(() => getStonePaverTexture(), []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (reducedMotion) return;

    if (dishRef.current) {
      dishRef.current.rotation.y = Math.sin(t * 0.5) * 0.7;
    }

    // Subtle expanding radar/signal pulse rings around the masthead
    if (pulseRing1Ref.current) {
      const p1 = (t * 0.45) % 1;
      const s1 = 0.5 + p1 * 2.2;
      pulseRing1Ref.current.scale.set(s1, s1, 1);
      pulseRing1Ref.current.material.opacity = (1 - p1) * 0.65;
    }
    if (pulseRing2Ref.current) {
      const p2 = (t * 0.45 + 0.5) % 1;
      const s2 = 0.5 + p2 * 2.2;
      pulseRing2Ref.current.scale.set(s2, s2, 1);
      pulseRing2Ref.current.material.opacity = (1 - p2) * 0.65;
    }
  });

  return (
    <group position={[28, y, 8]}>
      {/* === STEPPED ARCHITECTURAL BASE PAD === */}
      <mesh position={[0, 0.1, 0]} receiveShadow>
        <cylinderGeometry args={[5.4, 5.8, 0.2, 32]} />
        <meshStandardMaterial map={stoneTex} color="#343c42" roughness={0.7} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0.24, 0]} receiveShadow>
        <cylinderGeometry args={[4.4, 4.7, 0.14, 32]} />
        <meshStandardMaterial map={concreteTex} color="#cfd5d9" roughness={0.5} metalness={0.18} />
      </mesh>

      {/* Perimeter Proximity Ring */}
      <mesh position={[0, 0.32, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[4.15, 4.35, 48]} />
        <meshStandardMaterial
          color={isHighlighted ? '#C8F169' : '#58d4f0'}
          emissive={isHighlighted ? '#C8F169' : '#58d4f0'}
          emissiveIntensity={isHighlighted ? 1.2 : 0.45}
        />
      </mesh>

      {/* Four Perimeter Bollard Lights */}
      {[0.6, 2.2, 4.0, 5.5].map((ang, i) => (
        <group key={`bol-${i}`} position={[Math.cos(ang) * 4.8, 0.2, Math.sin(ang) * 4.8]}>
          <mesh position={[0, 0.3, 0]} castShadow>
            <cylinderGeometry args={[0.07, 0.09, 0.6, 8]} />
            <meshStandardMaterial color="#1f252a" roughness={0.45} metalness={0.55} />
          </mesh>
          <mesh position={[0, 0.62, 0]}>
            <cylinderGeometry args={[0.06, 0.06, 0.08, 8]} />
            <meshStandardMaterial color="#C8F169" emissive="#C8F169" emissiveIntensity={1.2} />
          </mesh>
        </group>
      ))}

      {/* === COMMUNICATIONS ROTUNDA BUILDING === */}
      {/* Lower Concrete Plinth */}
      <mesh position={[0, 0.65, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[2.45, 2.6, 0.7, 24]} />
        <meshStandardMaterial map={concreteTex} color="#454e56" roughness={0.65} metalness={0.25} />
      </mesh>

      {/* Main White Composite Rotunda */}
      <mesh position={[0, 1.8, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[2.15, 2.32, 1.65, 24]} />
        <meshStandardMaterial map={concreteTex} color="#e8ecef" roughness={0.38} metalness={0.22} />
      </mesh>

      {/* Recessed Glass Observation Band */}
      <mesh position={[0, 1.95, 0]}>
        <cylinderGeometry args={[2.22, 2.22, 0.55, 24]} />
        <meshStandardMaterial
          color="#102530"
          emissive="#4dbde0"
          emissiveIntensity={isHighlighted ? 0.55 : 0.25}
          roughness={0.12}
          metalness={0.85}
        />
      </mesh>

      {/* Amber Architectural Mid-Band */}
      <mesh position={[0, 1.25, 0]}>
        <cylinderGeometry args={[2.36, 2.36, 0.24, 24]} />
        <meshStandardMaterial color="#e88b2e" roughness={0.38} metalness={0.35} />
      </mesh>

      {/* Roof Parapet & Equipment Deck */}
      <mesh position={[0, 2.74, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[2.3, 2.15, 0.24, 24]} />
        <meshStandardMaterial color="#2a3136" roughness={0.45} metalness={0.55} />
      </mesh>
      <mesh position={[0, 2.88, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.24, 0.045, 8, 36]} />
        <meshStandardMaterial color="#e88b2e" emissive="#e88b2e" emissiveIntensity={0.65} />
      </mesh>

      {/* === WEST-FACING CONTACT & CV KIOSK (faces incoming walkway at x=25, z=8) === */}
      <InWorldScreen
        position={[-3.1, 3.3, 0]}
        active={isHighlighted}
        eyebrow="Signal Station // East"
        title="Contact & CV"
        subtitle={PORTFOLIO_CONFIG.availability}
        body={`Email: ${CONTACT_DATA.email}\nPhone: ${CONTACT_DATA.phone}\nLocation: ${CONTACT_DATA.location}`}
        bullets={[
          'CV PDF ready to download below',
          'Open to Full-Time, Hybrid, Remote, or On-Site roles',
        ]}
        footer="Use the bar below to download CV or email me"
      />
      <group position={[-2.9, 0.31, 0]} rotation={[0, -Math.PI / 2, 0]}>
        {/* Pedestal */}
        <mesh position={[0, 0.55, 0]} castShadow>
          <boxGeometry args={[1.1, 1.1, 0.48]} />
          <meshStandardMaterial color="#22282d" roughness={0.45} metalness={0.55} />
        </mesh>
        {/* Tilted Glass Screen */}
        <mesh position={[0, 1.25, 0.08]} rotation={[-0.35, 0, 0]}>
          <boxGeometry args={[0.96, 0.58, 0.06]} />
          <meshStandardMaterial
            color="#0c1d26"
            emissive={isHighlighted ? '#C8F169' : '#58d4f0'}
            emissiveIntensity={isHighlighted ? 0.95 : 0.45}
            roughness={0.15}
            metalness={0.7}
          />
        </mesh>
        {!lowQuality && (
          <pointLight
            position={[0, 1.4, 0.45]}
            color={isHighlighted ? '#C8F169' : '#58d4f0'}
            intensity={isHighlighted ? 2.2 : 0.9}
            distance={4}
            decay={2}
          />
        )}
      </group>

      {/* === STEEL LATTICE COMMUNICATIONS MAST === */}
      <group position={[0, 2.86, 0]}>
        {/* Base Flange */}
        <mesh position={[0, 0.14, 0]} castShadow>
          <cylinderGeometry args={[0.85, 1.0, 0.28, 8]} />
          <meshStandardMaterial color="#3c454d" roughness={0.4} metalness={0.65} />
        </mesh>

        {/* Four Tapered Corner Struts */}
        {MAST_STRUT_ANGLES.map((ang, i) => {
          const rBot = 0.62;
          const x = Math.cos(ang) * rBot * 0.72;
          const z = Math.sin(ang) * rBot * 0.72;
          return (
            <mesh
              key={`strut-${i}`}
              position={[x, 2.85, z]}
              rotation={[Math.sin(ang) * 0.065, 0, -Math.cos(ang) * 0.065]}
              castShadow
            >
              <cylinderGeometry args={[0.045, 0.08, 5.6, 8]} />
              <meshStandardMaterial color="#707b84" roughness={0.35} metalness={0.75} />
            </mesh>
          );
        })}

        {/* Horizontal Lattice Bracing Rings */}
        {[1.1, 2.2, 3.3, 4.4, 5.4].map((ry, i) => {
          const rad = 0.62 - ry * 0.068;
          return (
            <mesh key={`ring-${i}`} position={[0, ry, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[rad, 0.032, 6, 16]} />
              <meshStandardMaterial color="#4e5861" roughness={0.4} metalness={0.7} />
            </mesh>
          );
        })}

        {/* Central Coaxial Conduit */}
        <mesh position={[0, 2.8, 0]}>
          <cylinderGeometry args={[0.08, 0.12, 5.6, 8]} />
          <meshStandardMaterial color="#2a3136" roughness={0.5} metalness={0.6} />
        </mesh>
      </group>

      {/* === PARABOLIC SATELLITE DISH ASSEMBLY === */}
      <group ref={dishRef} position={[0, 8.35, 0]}>
        {/* Gimbal Mount */}
        <mesh position={[0, 0, 0]} castShadow>
          <cylinderGeometry args={[0.24, 0.3, 0.4, 12]} />
          <meshStandardMaterial color="#3c454d" roughness={0.4} metalness={0.65} />
        </mesh>

        {/* Tilted Dish Bowl */}
        <group position={[0, 0.25, 0.2]} rotation={[0.72, 0, 0]}>
          {/* Outer Dish Reflector */}
          <mesh castShadow>
            <cylinderGeometry args={[1.32, 0.35, 0.42, 24]} />
            <meshStandardMaterial color="#f0f2f4" roughness={0.28} metalness={0.45} />
          </mesh>
          {/* Inner Dish Rim Accent */}
          <mesh position={[0, 0.21, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.32, 0.04, 8, 32]} />
            <meshStandardMaterial color="#e88b2e" roughness={0.35} metalness={0.5} />
          </mesh>
          {/* Feed Horn Tripod Struts */}
          {[0, (2 * Math.PI) / 3, (4 * Math.PI) / 3].map((a, i) => (
            <mesh
              key={`feed-${i}`}
              position={[Math.cos(a) * 0.45, 0.48, Math.sin(a) * 0.45]}
              rotation={[Math.sin(a) * 0.55, 0, -Math.cos(a) * 0.55]}
            >
              <cylinderGeometry args={[0.02, 0.025, 0.95, 6]} />
              <meshStandardMaterial color="#4a5359" metalness={0.7} roughness={0.3} />
            </mesh>
          ))}
          {/* Glowing Feed Transceiver */}
          <mesh position={[0, 0.85, 0]}>
            <cylinderGeometry args={[0.09, 0.14, 0.2, 10]} />
            <meshStandardMaterial color="#58d4f0" emissive="#58d4f0" emissiveIntensity={1.2} />
          </mesh>
        </group>
      </group>

      {/* === MASTHEAD BEACON & EXPANDING SIGNAL PULSES === */}
      <mesh position={[0, 9.5, 0]}>
        <sphereGeometry args={[0.24, 14, 14]} />
        <meshStandardMaterial
          color="#C8F169"
          emissive="#C8F169"
          emissiveIntensity={isHighlighted ? 2.4 : 1.5}
        />
      </mesh>
      <mesh ref={pulseRing1Ref} position={[0, 9.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.85, 0.98, 32]} />
        <meshBasicMaterial color="#C8F169" transparent opacity={0.5} side={2} />
      </mesh>
      <mesh ref={pulseRing2Ref} position={[0, 9.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.85, 0.98, 32]} />
        <meshBasicMaterial color="#58d4f0" transparent opacity={0.5} side={2} />
      </mesh>
      {!lowQuality && (
        <pointLight position={[0, 9.5, 0]} color="#C8F169" intensity={2.5} distance={10} decay={2} />
      )}

      {/* === DISTRICT LABEL === */}
      <Billboard position={[0, 4.1, 0]}>
        <Text
          fontSize={0.4}
          color={isHighlighted ? '#C8F169' : '#E9E6DF'}
          outlineWidth={0.025}
          outlineColor="#101315"
          anchorX="center"
          anchorY="middle"
        >
          SIGNAL STATION // CONTACT & CV
        </Text>
      </Billboard>
    </group>
  );
}
