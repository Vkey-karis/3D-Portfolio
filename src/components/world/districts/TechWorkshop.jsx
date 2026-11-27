import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Billboard, Text } from '@react-three/drei';
import * as THREE from 'three';
import { SKILL_STATIONS } from '../../../data/skills';
import { getTerrainHeight } from '../../../utils/movementUtils';
import { Collider } from '../Collider';

/* ─── Holographic Screen Panel ───────────────────────────────────── */
function HoloScreen({ position, rotation = [0, 0, 0], width = 3.8, height = 2.3, color = '#4dbde0', label = '' }) {
  const glowRef = useRef();
  useFrame(({ clock }) => {
    if (glowRef.current) {
      glowRef.current.material.emissiveIntensity = 0.42 + Math.sin(clock.getElapsedTime() * 1.3) * 0.12;
    }
  });
  return (
    <group position={position} rotation={rotation}>
      {/* Screen glass */}
      <mesh ref={glowRef}>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial
          color="#06151e"
          emissive={color}
          emissiveIntensity={0.42}
          transparent
          opacity={0.92}
        />
      </mesh>
      {/* Frame top bar */}
      <mesh position={[0, height / 2 + 0.04, 0]}>
        <boxGeometry args={[width + 0.08, 0.06, 0.04]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.2} />
      </mesh>
      {/* Frame bottom bar */}
      <mesh position={[0, -(height / 2) - 0.04, 0]}>
        <boxGeometry args={[width + 0.08, 0.06, 0.04]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.2} />
      </mesh>
      {/* Frame sides */}
      {[-1, 1].map((s, i) => (
        <mesh key={i} position={[s * (width / 2 + 0.04), 0, 0]}>
          <boxGeometry args={[0.06, height + 0.08, 0.04]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.2} />
        </mesh>
      ))}
      {/* Grid overlay lines */}
      {[-height / 4, 0, height / 4].map((gy, i) => (
        <mesh key={`gl-${i}`} position={[0, gy, 0.02]}>
          <planeGeometry args={[width - 0.1, 0.015]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.6} transparent opacity={0.4} />
        </mesh>
      ))}
      {label ? (
        <Billboard position={[0, height / 2 + 0.35, 0]}>
          <Text fontSize={0.19} color={color} outlineWidth={0.015} outlineColor="#101315" anchorX="center" anchorY="middle">
            {label}
          </Text>
        </Billboard>
      ) : null}
    </group>
  );
}

/* ─── Neon Floor Strip ───────────────────────────────────────────── */
function NeonStrip({ position, rotation = [0, 0, 0], length = 4, color = '#C8F169' }) {
  return (
    <mesh position={position} rotation={rotation}>
      <boxGeometry args={[length, 0.04, 0.12]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.5} />
    </mesh>
  );
}

/* ─── Command Console Station ─────────────────────────────────────── */
function CommandConsole({ station, isHighlighted, lowQuality = false }) {
  const y = getTerrainHeight(station.position[0], station.position[2]);
  const screenColor = isHighlighted ? '#C8F169' : '#58d4f0';
  const stripColor  = isHighlighted ? '#C8F169' : '#e88b2e';
  const pulseRef = useRef();

  useFrame(({ clock }) => {
    if (pulseRef.current && isHighlighted) {
      pulseRef.current.material.emissiveIntensity = 0.9 + Math.sin(clock.getElapsedTime() * 3) * 0.4;
    }
  });

  return (
    <group position={[station.position[0], y, station.position[2]]}>
      <Collider type="box" position={[0, 0, -0.35]} halfW={1.2} halfD={0.6} />
      {/* Raised platform deck */}
      <mesh position={[0, 0.08, 0]} receiveShadow>
        <boxGeometry args={[3.4, 0.16, 2.8]} />
        <meshStandardMaterial color="#2a3138" roughness={0.5} metalness={0.55} />
      </mesh>

      {/* Hexagonal floor inlay */}
      <mesh position={[0, 0.17, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.1, 6]} />
        <meshStandardMaterial color={stripColor} emissive={stripColor} emissiveIntensity={0.3} transparent opacity={0.55} />
      </mesh>

      {/* Front neon strip */}
      <NeonStrip position={[0, 0.17, 1.15]} color={stripColor} length={2.2} />
      {/* Side neon strips */}
      <NeonStrip position={[1.6, 0.17, 0]} rotation={[0, Math.PI / 2, 0]} color={stripColor} length={2.4} />
      <NeonStrip position={[-1.6, 0.17, 0]} rotation={[0, Math.PI / 2, 0]} color={stripColor} length={2.4} />

      {/* Main console desk body */}
      <mesh position={[0, 0.72, -0.35]} castShadow receiveShadow>
        <boxGeometry args={[2.3, 0.92, 0.9]} />
        <meshStandardMaterial color="#1a2228" roughness={0.4} metalness={0.65} />
      </mesh>

      {/* Console top — sloped surface with control panels */}
      <mesh position={[0, 1.19, -0.21]} rotation={[0.32, 0, 0]}>
        <boxGeometry args={[2.15, 0.07, 0.72]} />
        <meshStandardMaterial color="#2f3c45" roughness={0.3} metalness={0.7} />
      </mesh>

      {/* Control panel buttons row */}
      {[-0.6, -0.2, 0.2, 0.6].map((bx, bi) => (
        <mesh key={bi} position={[bx, 1.25, -0.08]}>
          <boxGeometry args={[0.12, 0.06, 0.12]} />
          <meshStandardMaterial
            color={bi % 2 === 0 ? '#e88b2e' : '#58d4f0'}
            emissive={bi % 2 === 0 ? '#e88b2e' : '#58d4f0'}
            emissiveIntensity={0.8}
          />
        </mesh>
      ))}

      {/* Dual holographic monitors */}
      {[-0.6, 0.6].map((mx, i) => (
        <group key={i} position={[mx, 1.75, -0.56]} rotation={[-0.1, mx < 0 ? 0.15 : -0.15, 0]}>
          <mesh>
            <boxGeometry args={[0.98, 0.6, 0.04]} />
            <meshStandardMaterial color="#0d1b22" emissive={screenColor} emissiveIntensity={isHighlighted ? 0.95 : 0.4} transparent opacity={0.92} />
          </mesh>
          {/* Top glow bar */}
          <mesh position={[0, 0.32, 0]}>
            <boxGeometry args={[0.98, 0.04, 0.05]} />
            <meshStandardMaterial color={screenColor} emissive={screenColor} emissiveIntensity={1.2} />
          </mesh>
          {/* Scan lines */}
          {[-0.12, 0, 0.12].map((ly, li) => (
            <mesh key={li} position={[0, ly, 0.03]}>
              <planeGeometry args={[0.88, 0.012]} />
              <meshStandardMaterial color={screenColor} emissive={screenColor} emissiveIntensity={0.4} transparent opacity={0.3} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Chair */}
      <group position={[0, 0.16, 0.6]}>
        <mesh position={[0, 0.44, 0]} castShadow>
          <boxGeometry args={[0.6, 0.1, 0.56]} />
          <meshStandardMaterial color="#252c32" roughness={0.55} />
        </mesh>
        <mesh position={[0, 0.86, 0.22]} castShadow>
          <boxGeometry args={[0.56, 0.74, 0.1]} />
          <meshStandardMaterial color="#252c32" roughness={0.55} />
        </mesh>
        {/* Chair glide neon base */}
        <mesh ref={pulseRef} position={[0, 0.1, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 0.06, 8]} />
          <meshStandardMaterial color={stripColor} emissive={stripColor} emissiveIntensity={isHighlighted ? 1.0 : 0.3} />
        </mesh>
      </group>

      {/* Overhead danger light */}
      {isHighlighted && !lowQuality && (
        <pointLight position={[0, 2.4, -0.3]} color="#C8F169" intensity={2.0} distance={5} decay={2} />
      )}

      {/* Station label */}
      <Billboard position={[0, 2.65, -0.3]}>
        <Text
          fontSize={0.27}
          color={isHighlighted ? '#C8F169' : '#E9E6DF'}
          outlineWidth={0.025}
          outlineColor="#101315"
          anchorX="center"
          anchorY="middle"
        >
          {station.shortTitle.toUpperCase()}
        </Text>
      </Billboard>
    </group>
  );
}

/* ─── Main Tech Workshop ─────────────────────────────────────────── */
export function TechWorkshop({ activeInteractableId, lowQuality = false }) {
  const y = getTerrainHeight(-22, -15);
  const coreRef = useRef();
  const ringRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (coreRef.current) coreRef.current.rotation.y = t * 0.4;
    if (ringRef.current) ringRef.current.rotation.z = t * 0.25;
  });

  return (
    <group>
      {/* ===  COMMAND BRIDGE STRUCTURE === */}
      <group position={[-22, y, -15]}>

        {/* Main octagonal platform */}
        <mesh position={[0, 0.06, -1.2]} receiveShadow>
          <cylinderGeometry args={[13, 13.5, 0.14, 8]} />
          <meshStandardMaterial color="#1e262c" roughness={0.6} metalness={0.4} />
        </mesh>

        {/* Inner elevated deck ring */}
        <mesh position={[0, 0.14, -1.2]} receiveShadow>
          <cylinderGeometry args={[8.5, 9, 0.12, 8]} />
          <meshStandardMaterial color="#252d34" roughness={0.55} metalness={0.45} />
        </mesh>

        {/* Outer neon trim ring on floor */}
        <mesh position={[0, 0.22, -1.2]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[8.6, 9.0, 32]} />
          <meshStandardMaterial color="#e88b2e" emissive="#e88b2e" emissiveIntensity={0.8} />
        </mesh>

        {/* Inner neon floor ring */}
        <mesh position={[0, 0.22, -1.2]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[4.2, 4.5, 32]} />
          <meshStandardMaterial color="#58d4f0" emissive="#58d4f0" emissiveIntensity={0.7} />
        </mesh>

        {/* === PANORAMIC BACK DISPLAY WALL === */}
        {/* Wall backing */}
        <mesh position={[0, 3.2, -11.2]} castShadow receiveShadow>
          <boxGeometry args={[16, 6.0, 0.55]} />
          <meshStandardMaterial color="#1a2228" roughness={0.45} metalness={0.55} />
        </mesh>

        {/* Three wide holographic screens on wall */}
        <HoloScreen position={[-5, 3.4, -10.9]} color="#4dbde0" label="FRONTEND / BACKEND" />
        <HoloScreen position={[0, 3.8, -10.9]} width={4.2} height={2.6} color="#e88b2e" label="SYSTEMS / DATA" />
        <HoloScreen position={[5, 3.4, -10.9]} color="#C8F169" label="DEVOPS / DEPLOY" />

        {/* Wall top accent bar */}
        <mesh position={[0, 6.35, -11.0]}>
          <boxGeometry args={[16.5, 0.1, 0.15]} />
          <meshStandardMaterial color="#58d4f0" emissive="#58d4f0" emissiveIntensity={1.2} />
        </mesh>

        {/* === STRUCTURAL ARCH RIBS === */}
        {[-5.5, 0, 5.5].map((rx, i) => (
          <group key={`arch-${i}`}>
            {/* Vertical column */}
            <mesh position={[rx, 3.4, -10.5]} castShadow>
              <boxGeometry args={[0.3, 6.8, 0.3]} />
              <meshStandardMaterial color="#2f3d47" roughness={0.4} metalness={0.7} />
            </mesh>
            {/* Horizontal beam */}
            <mesh position={[rx, 5.5, -5.5]} castShadow>
              <boxGeometry args={[0.28, 0.28, 10.5]} />
              <meshStandardMaterial color="#354450" roughness={0.4} metalness={0.65} />
            </mesh>
            {/* Neon accent on column */}
            <mesh position={[rx, 1.8, -10.45]}>
              <boxGeometry args={[0.08, 2.4, 0.08]} />
              <meshStandardMaterial color="#e88b2e" emissive="#e88b2e" emissiveIntensity={1.0} />
            </mesh>
          </group>
        ))}

        {/* === CENTRAL HOLOGRAPHIC CORE PILLAR === */}
        {/* Pillar body */}
        <mesh position={[0, 2.8, 0]} castShadow>
          <cylinderGeometry args={[0.75, 1.0, 5.6, 8]} />
          <meshStandardMaterial color="#2c3840" roughness={0.4} metalness={0.6} />
        </mesh>

        {/* Rotating outer wireframe ring */}
        <mesh ref={ringRef} position={[0, 3.2, 0]}>
          <torusGeometry args={[1.8, 0.055, 6, 32]} />
          <meshStandardMaterial color="#58d4f0" emissive="#58d4f0" emissiveIntensity={1.0} wireframe />
        </mesh>

        {/* Central glowing core orb */}
        <mesh ref={coreRef} position={[0, 3.2, 0]}>
          <icosahedronGeometry args={[0.6, 1]} />
          <meshStandardMaterial
            color="#C8F169"
            emissive="#C8F169"
            emissiveIntensity={1.2}
            wireframe
          />
        </mesh>

        {/* Top crown disc */}
        <mesh position={[0, 5.7, 0]}>
          <cylinderGeometry args={[1.1, 1.1, 0.14, 8]} />
          <meshStandardMaterial color="#C8F169" emissive="#C8F169" emissiveIntensity={1.1} />
        </mesh>

        {/* Core point light */}
        {!lowQuality && (
          <pointLight position={[0, 3.2, 0]} color="#58d4f0" intensity={4} distance={12} decay={2} />
        )}

        {/* === FLOOR NEON PATHS from core outward === */}
        {[0, Math.PI / 4, Math.PI / 2, (3 * Math.PI) / 4, Math.PI, (5 * Math.PI) / 4, (3 * Math.PI) / 2, (7 * Math.PI) / 4].map((angle, i) => (
          <mesh
            key={`ray-${i}`}
            position={[Math.sin(angle) * 4.5, 0.21, -1.2 + Math.cos(angle) * 4.5]}
            rotation={[0, -angle, 0]}
          >
            <boxGeometry args={[0.08, 0.04, 4.5]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? '#58d4f0' : '#e88b2e'}
              emissive={i % 2 === 0 ? '#58d4f0' : '#e88b2e'}
              emissiveIntensity={0.7}
            />
          </mesh>
        ))}

        {/* === SIDE HOLOGRAPHIC PANELS === */}
        <HoloScreen
          position={[-11, 2.4, -1.2]}
          rotation={[0, Math.PI / 2, 0]}
          width={5}
          height={3}
          color="#4dbde0"
          label="REAL-TIME SYSTEMS"
        />
        <HoloScreen
          position={[11, 2.4, -1.2]}
          rotation={[0, -Math.PI / 2, 0]}
          width={5}
          height={3}
          color="#C8F169"
          label="DATABASES & APIs"
        />

        {/* District label */}
        <Billboard position={[0, 7.0, 0]}>
          <Text
            fontSize={0.52}
            color="#E9E6DF"
            outlineWidth={0.03}
            outlineColor="#101315"
            anchorX="center"
            anchorY="middle"
          >
            TECH WORKSHOP // SKILLS
          </Text>
        </Billboard>

        {/* Ambient overhead light */}
        {!lowQuality && (
          <>
            <pointLight position={[0, 8, -5]} color="#b0d8f8" intensity={3.5} distance={22} decay={2} />
            <pointLight position={[-6, 4, -4]} color="#e88b2e" intensity={2} distance={10} decay={2} />
            <pointLight position={[6, 4, -4]} color="#C8F169" intensity={2} distance={10} decay={2} />
          </>
        )}
      </group>

      {/* === FIVE INTERACTIVE COMMAND CONSOLE STATIONS === */}
      {SKILL_STATIONS.map((station) => (
        <CommandConsole
          key={station.id}
          station={station}
          isHighlighted={activeInteractableId === station.id}
          lowQuality={lowQuality}
        />
      ))}
    </group>
  );
}
