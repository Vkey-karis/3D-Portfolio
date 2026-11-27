import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Billboard, Text } from '@react-three/drei';
import { getTerrainHeight } from '../../../utils/movementUtils';
import { Collider } from '../Collider';

const SOCIAL_CHANNELS = [
  { label: 'LINKEDIN',   icon: 'in',  pos: [-3.5,  0,  -3.5], color: '#0A66C2',  glow: '#3a9eff' },
  { label: 'GITHUB',     icon: '</>',  pos: [ 3.5,  0,  -3.5], color: '#e0e0e0',  glow: '#ffffff' },
  { label: 'EMAIL',      icon: '@',   pos: [-3.5,  0,   3.5], color: '#C8F169',  glow: '#d6ff7a' },
  { label: 'PHONE',      icon: '✆',   pos: [ 3.5,  0,   3.5], color: '#e88b2e',  glow: '#ffa040' },
];

/* ─── Futuristic Channel Totem ───────────────────────────────────── */
function ChannelTotem({ channel, isHighlighted, lowQuality = false }) {
  const capRef = useRef();
  useFrame(({ clock }) => {
    if (capRef.current) {
      capRef.current.rotation.y = clock.getElapsedTime() * (isHighlighted ? 1.4 : 0.5);
    }
  });

  return (
    <group position={channel.pos}>
      <Collider type="circle" radius={0.9} />
      {/* Octagonal base platform */}
      <mesh position={[0, 0.1, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[0.75, 0.9, 0.2, 8]} />
        <meshStandardMaterial color="#d8dde0" roughness={0.35} metalness={0.3} />
      </mesh>
      {/* Orange accent ring on base */}
      <mesh position={[0, 0.22, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.68, 0.76, 32]} />
        <meshStandardMaterial color="#e88b2e" emissive="#e88b2e" emissiveIntensity={0.6} />
      </mesh>

      {/* Totem shaft — white with metallic sheen */}
      <mesh position={[0, 1.6, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.22, 2.8, 12]} />
        <meshStandardMaterial color="#f0f2f4" roughness={0.3} metalness={0.4} />
      </mesh>
      {/* Neon stripe on shaft */}
      <mesh position={[0.14, 1.3, 0]}>
        <boxGeometry args={[0.04, 1.4, 0.04]} />
        <meshStandardMaterial color={channel.glow} emissive={channel.glow} emissiveIntensity={1.2} />
      </mesh>

      {/* Upper widened cylinder (dome cap support) */}
      <mesh position={[0, 3.1, 0]} castShadow>
        <cylinderGeometry args={[0.52, 0.18, 0.4, 8]} />
        <meshStandardMaterial color="#f0f2f4" roughness={0.3} metalness={0.35} />
      </mesh>

      {/* Dome cap */}
      <mesh position={[0, 3.55, 0]} castShadow>
        <sphereGeometry args={[0.52, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#e5eaee" roughness={0.25} metalness={0.5} />
      </mesh>

      {/* Orange accent ring at top */}
      <mesh position={[0, 3.32, 0]}>
        <torusGeometry args={[0.52, 0.055, 6, 24]} />
        <meshStandardMaterial color="#e88b2e" emissive="#e88b2e" emissiveIntensity={0.9} />
      </mesh>

      {/* Channel icon display on dome face */}
      <mesh ref={capRef} position={[0, 3.55, 0.3]}>
        <sphereGeometry args={[0.26, 8, 6]} />
        <meshStandardMaterial
          color={channel.color}
          emissive={channel.glow}
          emissiveIntensity={isHighlighted ? 1.6 : 0.65}
          roughness={0.2}
          metalness={0.4}
        />
      </mesh>

      {/* Point light from cap */}
      {!lowQuality && (
        <pointLight
          position={[0, 3.55, 0]}
          color={channel.glow}
          intensity={isHighlighted ? 3.5 : 1.0}
          distance={4.5}
          decay={2}
        />
      )}

      {/* Channel label */}
      <Billboard position={[0, 4.4, 0]}>
        <Text
          fontSize={0.24}
          color={isHighlighted ? '#C8F169' : '#E9E6DF'}
          outlineWidth={0.02}
          outlineColor="#101315"
          anchorX="center"
          anchorY="middle"
        >
          {channel.label}
        </Text>
      </Billboard>
    </group>
  );
}

/* ─── Decorative Canopy Arch Segment ─────────────────────────────── */
function CanopyArch({ angle, radius = 5.5, color = '#e88b2e' }) {
  const x = Math.sin(angle) * radius;
  const z = Math.cos(angle) * radius;
  return (
    <group position={[x, 4.6, z]} rotation={[0, -angle, 0]}>
      <Collider type="circle" position={[0, -4.6, 0]} radius={0.25} />
      {/* Vertical post */}
      <mesh position={[0, -1.4, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.1, 2.8, 8]} />
        <meshStandardMaterial color="#f0f2f4" roughness={0.3} metalness={0.4} />
      </mesh>
      {/* Top finial */}
      <mesh position={[0, 0.2, 0]}>
        <sphereGeometry args={[0.14, 8, 6]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.9} />
      </mesh>
    </group>
  );
}

/* ─── SocialsCentre — Main Component ─────────────────────────────── */
export function SocialsCentre({ activeInteractableId, reducedMotion, lowQuality = false }) {
  const beaconRef  = useRef();
  const haloRef    = useRef();
  const outerRingRef = useRef();
  const y = getTerrainHeight(14, 14);
  const isHighlighted = activeInteractableId === 'interact-socials-centre';

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (!reducedMotion) {
      if (beaconRef.current)   beaconRef.current.rotation.y = t * 0.7;
      if (haloRef.current)     haloRef.current.rotation.z   = -t * 0.3;
      if (outerRingRef.current) outerRingRef.current.rotation.z = t * 0.15;
    }
  });

  return (
    <group position={[14, y, 14]}>

      {/* === GROUND PLATFORM TIERS === */}
      {/* Outer wide base */}
      <mesh position={[0, 0.08, 0]} receiveShadow>
        <cylinderGeometry args={[7.5, 8.0, 0.16, 32]} />
        <meshStandardMaterial color="#d8dde0" roughness={0.5} metalness={0.2} />
      </mesh>
      {/* Orange trim ring on outer base */}
      <mesh position={[0, 0.17, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[7.3, 7.6, 48]} />
        <meshStandardMaterial color="#e88b2e" emissive="#e88b2e" emissiveIntensity={0.7} />
      </mesh>

      {/* Mid raised terrace */}
      <mesh position={[0, 0.26, 0]} receiveShadow>
        <cylinderGeometry args={[5.5, 6.0, 0.18, 24]} />
        <meshStandardMaterial color="#f0f2f4" roughness={0.4} metalness={0.25} />
      </mesh>
      {/* Cyan accent ring on mid terrace */}
      <mesh position={[0, 0.36, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[5.2, 5.5, 32]} />
        <meshStandardMaterial color="#68e1f5" emissive="#68e1f5" emissiveIntensity={isHighlighted ? 1.0 : 0.4} />
      </mesh>

      {/* Inner core raised disc */}
      <mesh position={[0, 0.44, 0]} receiveShadow>
        <cylinderGeometry args={[2.8, 3.1, 0.16, 16]} />
        <meshStandardMaterial color="#e5eaee" roughness={0.35} metalness={0.3} />
      </mesh>
      {/* Green proximity ring */}
      <mesh position={[0, 0.53, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.6, 2.85, 32]} />
        <meshStandardMaterial
          color={isHighlighted ? '#C8F169' : '#68e1f5'}
          emissive={isHighlighted ? '#C8F169' : '#68e1f5'}
          emissiveIntensity={isHighlighted ? 1.4 : 0.5}
        />
      </mesh>

      {/* === FOUR CHANNEL TOTEMS === */}
      {SOCIAL_CHANNELS.map((ch) => (
        <ChannelTotem key={ch.label} channel={ch} isHighlighted={isHighlighted} lowQuality={lowQuality} />
      ))}

      {/* === CENTRAL BEACON COLUMN === */}
      {/* Column base */}
      <mesh position={[0, 0.9, 0]} castShadow>
        <cylinderGeometry args={[0.6, 0.8, 1.0, 8]} />
        <meshStandardMaterial color="#d8dde0" roughness={0.35} metalness={0.4} />
      </mesh>
      {/* Column shaft */}
      <mesh position={[0, 2.4, 0]} castShadow>
        <cylinderGeometry args={[0.28, 0.32, 2.0, 8]} />
        <meshStandardMaterial color="#f0f2f4" roughness={0.3} metalness={0.4} />
      </mesh>
      {/* Orange mid-band */}
      <mesh position={[0, 2.4, 0]}>
        <torusGeometry args={[0.32, 0.055, 6, 24]} />
        <meshStandardMaterial color="#e88b2e" emissive="#e88b2e" emissiveIntensity={0.9} />
      </mesh>

      {/* Rotating beacon orb */}
      <mesh ref={beaconRef} position={[0, 3.4, 0]}>
        <icosahedronGeometry args={[0.52, 1]} />
        <meshStandardMaterial
          color="#C8F169"
          emissive="#C8F169"
          emissiveIntensity={isHighlighted ? 1.8 : 0.85}
          roughness={0.15}
          metalness={0.6}
          wireframe
        />
      </mesh>
      {/* Solid inner orb */}
      <mesh position={[0, 3.4, 0]}>
        <sphereGeometry args={[0.3, 12, 10]} />
        <meshStandardMaterial
          color="#C8F169"
          emissive="#C8F169"
          emissiveIntensity={isHighlighted ? 1.4 : 0.6}
          roughness={0.2}
          metalness={0.5}
        />
      </mesh>

      {/* Spinning halo ring */}
      <mesh ref={haloRef} position={[0, 3.4, 0]}>
        <torusGeometry args={[0.9, 0.04, 6, 32]} />
        <meshStandardMaterial color="#68e1f5" emissive="#68e1f5" emissiveIntensity={1.1} />
      </mesh>

      {/* Beacon light */}
      {!lowQuality && (
        <pointLight position={[0, 3.4, 0]} color="#C8F169" intensity={isHighlighted ? 6 : 3} distance={9} decay={2} />
      )}

      {/* === CANOPY ARCH POSTS (8-point ring) === */}
      {[0, Math.PI / 4, Math.PI / 2, (3 * Math.PI) / 4,
        Math.PI, (5 * Math.PI) / 4, (3 * Math.PI) / 2, (7 * Math.PI) / 4].map((a, i) => (
        <CanopyArch key={i} angle={a} color={i % 2 === 0 ? '#e88b2e' : '#68e1f5'} />
      ))}

      {/* Canopy overhead ring torus */}
      <mesh ref={outerRingRef} position={[0, 4.72, 0]}>
        <torusGeometry args={[5.5, 0.09, 8, 48]} />
        <meshStandardMaterial color="#f0f2f4" roughness={0.3} metalness={0.45} />
      </mesh>
      {/* Accent glowing ring on canopy */}
      <mesh position={[0, 4.78, 0]}>
        <torusGeometry args={[5.5, 0.045, 6, 48]} />
        <meshStandardMaterial color="#e88b2e" emissive="#e88b2e" emissiveIntensity={0.8} />
      </mesh>

      {/* === DECORATIVE DOME CAP ON CANOPY === */}
      <mesh position={[0, 5.4, 0]} castShadow>
        <sphereGeometry args={[1.2, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#e8ecef" roughness={0.25} metalness={0.5} transparent opacity={0.9} />
      </mesh>
      {/* Dome orange ring */}
      <mesh position={[0, 5.4, 0]}>
        <torusGeometry args={[1.2, 0.06, 6, 24]} />
        <meshStandardMaterial color="#e88b2e" emissive="#e88b2e" emissiveIntensity={0.9} />
      </mesh>

      {/* === SURROUNDING AMBIENT LIGHTS === */}
      {!lowQuality && (
        <>
          <pointLight position={[-5.5, 2, -5.5]} color="#0A66C2" intensity={1.5} distance={6} decay={2} />
          <pointLight position={[ 5.5, 2, -5.5]} color="#e0e0e0" intensity={1.5} distance={6} decay={2} />
          <pointLight position={[-5.5, 2,  5.5]} color="#C8F169" intensity={1.5} distance={6} decay={2} />
          <pointLight position={[ 5.5, 2,  5.5]} color="#e88b2e" intensity={1.5} distance={6} decay={2} />
        </>
      )}

      {/* === DISTRICT LABEL === */}
      <Billboard position={[0, 6.5, 0]}>
        <Text
          fontSize={0.44}
          color={isHighlighted ? '#C8F169' : '#E9E6DF'}
          outlineWidth={0.025}
          outlineColor="#101315"
          anchorX="center"
          anchorY="middle"
        >
          SOCIALS CENTRE
        </Text>
      </Billboard>
    </group>
  );
}
