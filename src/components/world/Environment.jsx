import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sky, Environment as DreiEnvironment, Lightformer } from '@react-three/drei';
import { getTerrainHeight } from '../../utils/movementUtils';
import { getConcreteTexture, getWoodTexture } from '../../utils/proceduralTextures';
import { Collider } from './Collider';

/**
 * Realistic multi-branch Acacia-inspired tree with textured bark & organic foliage clusters
 */
function AcaciaTree({ position, scale = 1, rotY = 0 }) {
  const y = getTerrainHeight(position[0], position[2]);
  const barkTex = useMemo(() => getWoodTexture(), []);

  return (
    <group position={[position[0], y, position[2]]} scale={scale} rotation={[0, rotY, 0]}>
      <Collider type="circle" radius={0.42 * scale} />
      {/* Main Tapered Trunk */}
      <mesh position={[0, 1.15, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.15, 0.3, 2.35, 10]} />
        <meshStandardMaterial map={barkTex} color="#6b4e38" roughness={0.94} />
      </mesh>
      {/* Forking Limbs */}
      <mesh position={[0.38, 2.05, 0.16]} rotation={[0.16, 0, -0.48]} castShadow>
        <cylinderGeometry args={[0.07, 0.13, 1.3, 8]} />
        <meshStandardMaterial map={barkTex} color="#6b4e38" roughness={0.94} />
      </mesh>
      <mesh position={[-0.32, 1.98, -0.18]} rotation={[-0.18, 0, 0.42]} castShadow>
        <cylinderGeometry args={[0.06, 0.11, 1.15, 8]} />
        <meshStandardMaterial map={barkTex} color="#6b4e38" roughness={0.94} />
      </mesh>

      {/* Organic Clustered Canopy */}
      <mesh position={[0, 2.72, 0]} scale={[1.45, 0.55, 1.35]} castShadow receiveShadow>
        <icosahedronGeometry args={[1.35, 1]} />
        <meshStandardMaterial color="#3c5e36" roughness={0.86} />
      </mesh>
      <mesh position={[0.75, 2.95, 0.32]} scale={[1.2, 0.48, 1.15]} castShadow>
        <icosahedronGeometry args={[0.98, 1]} />
        <meshStandardMaterial color="#4e7442" roughness={0.84} />
      </mesh>
      <mesh position={[-0.68, 2.86, -0.36]} scale={[1.15, 0.46, 1.1]} castShadow>
        <icosahedronGeometry args={[0.92, 1]} />
        <meshStandardMaterial color="#355431" roughness={0.88} />
      </mesh>
      <mesh position={[0.1, 3.12, -0.42]} scale={[1.05, 0.45, 1.0]} castShadow>
        <icosahedronGeometry args={[0.82, 1]} />
        <meshStandardMaterial color="#5c844c" roughness={0.82} />
      </mesh>
    </group>
  );
}

function RockCluster({ position, scale = 1 }) {
  const y = getTerrainHeight(position[0], position[2]);
  const stoneTex = useMemo(() => getConcreteTexture(), []);

  return (
    <group position={[position[0], y, position[2]]} scale={scale}>
      <Collider type="circle" radius={0.95 * scale} />
      <mesh position={[0, 0.34, 0]} rotation={[0.2, 0.5, 0.1]} scale={[1.2, 0.78, 1.0]} castShadow receiveShadow>
        <dodecahedronGeometry args={[0.78, 1]} />
        <meshStandardMaterial map={stoneTex} color="#6c665f" roughness={0.92} metalness={0.05} />
      </mesh>
      <mesh position={[0.68, 0.2, 0.32]} rotation={[0.4, 1.2, 0]} scale={[1.1, 0.75, 0.9]} castShadow receiveShadow>
        <dodecahedronGeometry args={[0.46, 1]} />
        <meshStandardMaterial map={stoneTex} color="#7a736a" roughness={0.92} metalness={0.05} />
      </mesh>
      <mesh position={[-0.55, 0.16, 0.42]} rotation={[0.1, 0.8, 0.2]} castShadow receiveShadow>
        <dodecahedronGeometry args={[0.32, 1]} />
        <meshStandardMaterial map={stoneTex} color="#5e5851" roughness={0.92} />
      </mesh>
    </group>
  );
}

function Cloud({ initialPos, speed, scale = 1, reducedMotion }) {
  const ref = useRef();
  useFrame((_, delta) => {
    if (!ref.current || reducedMotion) return;
    ref.current.position.x += speed * delta;
    if (ref.current.position.x > 95) ref.current.position.x = -95;
  });

  return (
    <group ref={ref} position={initialPos} scale={scale}>
      <mesh>
        <sphereGeometry args={[3.2, 12, 10]} />
        <meshStandardMaterial color="#ffffff" transparent opacity={0.82} roughness={0.95} />
      </mesh>
      <mesh position={[2.8, -0.35, 0.5]} scale={[1.25, 0.78, 0.95]}>
        <sphereGeometry args={[2.5, 12, 10]} />
        <meshStandardMaterial color="#f7f5f0" transparent opacity={0.78} roughness={0.95} />
      </mesh>
      <mesh position={[-2.5, -0.45, -0.35]} scale={[1.15, 0.72, 0.92]}>
        <sphereGeometry args={[2.3, 12, 10]} />
        <meshStandardMaterial color="#f7f5f0" transparent opacity={0.76} roughness={0.95} />
      </mesh>
      <mesh position={[0.4, 1.0, -0.3]} scale={[1.0, 0.7, 0.85]}>
        <sphereGeometry args={[2.1, 10, 8]} />
        <meshStandardMaterial color="#ffffff" transparent opacity={0.8} roughness={0.95} />
      </mesh>
    </group>
  );
}

export function Environment({ reducedMotion, isMobile, lowQuality = false }) {
  const trees = useMemo(
    () => [
      { pos: [11, 0, 18], scale: 1.05, rotY: 0.4 },
      { pos: [-11, 0, 20], scale: 0.95, rotY: 1.2 },
      { pos: [14, 0, -4], scale: 1.15, rotY: 2.1 },
      { pos: [-14, 0, -3], scale: 0.9, rotY: 0.8 },
      { pos: [30, 0, -8], scale: 1.1, rotY: 1.7 },
      { pos: [33, 0, 20], scale: 1.0, rotY: 2.8 },
      { pos: [-16, 0, -28], scale: 1.0, rotY: 0.2 },
      { pos: [16, 0, -28], scale: 1.1, rotY: 1.9 },
      { pos: [-37, 0, -10], scale: 1.05, rotY: 2.5 },
      { pos: [-15, 0, 27], scale: 0.85, rotY: 1.1 },
      { pos: [15, 0, 26], scale: 0.95, rotY: 0.6 },
    ],
    []
  );

  const rocks = useMemo(
    () => [
      { pos: [8, 0, 26], scale: 1.1 },
      { pos: [-8, 0, 25], scale: 0.9 },
      { pos: [18, 0, 17], scale: 1.2 },
      { pos: [-17, 0, -22], scale: 1.0 },
      { pos: [17, 0, -21], scale: 1.1 },
      { pos: [35, 0, 1], scale: 1.3 },
    ],
    []
  );

  const clouds = useMemo(
    () => [
      { pos: [-45, 24, -35], speed: 0.65, scale: 1.35 },
      { pos: [18, 27, 22], speed: 0.48, scale: 1.2 },
      { pos: [-8, 22, -58], speed: 0.55, scale: 1.5 },
      { pos: [48, 25, -24], speed: 0.6, scale: 1.25 },
      { pos: [-58, 21, 18], speed: 0.45, scale: 1.4 },
      { pos: [5, 29, 52], speed: 0.52, scale: 1.3 },
      { pos: [-26, 26, 46], speed: 0.58, scale: 1.15 },
      { pos: [62, 23, 8], speed: 0.42, scale: 1.45 },
    ],
    []
  );

  const lightMode = isMobile || lowQuality;
  const visibleTrees = lightMode ? trees.slice(0, 6) : trees;
  const visibleRocks = lightMode ? rocks.slice(0, 3) : rocks;
  const visibleClouds = lightMode ? clouds.slice(0, 3) : clouds;

  return (
    <group>
      <fog attach="fog" args={['#b8d8e8', 110, 320]} />

      {/* Crisp Realistic Daytime Sky */}
      <Sky
        distance={450000}
        sunPosition={[45, 58, 35]}
        turbidity={2.4}
        rayleigh={1.15}
        mieCoefficient={0.004}
        mieDirectionalG={0.8}
      />

      {/* Procedural IBL Environment for realistic metal/glass reflections (skipped in Lite mode) */}
      {!lowQuality && (
        <DreiEnvironment resolution={isMobile ? 32 : 64}>
          <Lightformer
            form="rect"
            intensity={1.6}
            color="#ffe7c2"
            position={[20, 14, 15]}
            scale={[24, 12, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={0.8}
            color="#7fa4ba"
            position={[-20, 12, -20]}
            scale={[30, 15, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="ring"
            intensity={0.5}
            color="#4f6448"
            position={[0, -10, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
            scale={30}
          />
        </DreiEnvironment>
      )}

      {visibleTrees.map((t, i) => (
        <AcaciaTree key={`tree-${i}`} position={t.pos} scale={t.scale} rotY={t.rotY} />
      ))}

      {visibleRocks.map((r, i) => (
        <RockCluster key={`rock-${i}`} position={r.pos} scale={r.scale} />
      ))}

      {visibleClouds.map((c, i) => (
        <Cloud
          key={`cloud-${i}`}
          initialPos={c.pos}
          speed={c.speed}
          scale={c.scale}
          reducedMotion={reducedMotion}
        />
      ))}
    </group>
  );
}
