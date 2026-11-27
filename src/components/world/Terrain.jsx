import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getTerrainHeight, ISLAND_RADIUS } from '../../utils/movementUtils';
import { getStonePaverTexture, getTerrainGrainTexture } from '../../utils/proceduralTextures';

const PATH_SEGMENTS = [
  { start: [0, 0], end: [0, 31], width: 2.8 },
  { start: [0, 0], end: [0, -30], width: 2.6 },
  { start: [0, 0], end: [20, -13], width: 2.2 },
  { start: [0, 0], end: [-20, -13], width: 2.2 },
  { start: [0, 0], end: [-28, 8], width: 2.5 },
  { start: [0, 0], end: [25, 8], width: 2.4 },
  { start: [0, 0], end: [14, 14], width: 2.0 },
];

function PathSegment({ start, end, width, paverTexture }) {
  const dx = end[0] - start[0];
  const dz = end[1] - start[1];
  const length = Math.hypot(dx, dz);
  const angle = Math.atan2(dx, dz);
  const midX = (start[0] + end[0]) / 2;
  const midZ = (start[1] + end[1]) / 2;
  const midY = (getTerrainHeight(start[0], start[1]) + getTerrainHeight(end[0], end[1])) / 2 + 0.05;

  const hStart = getTerrainHeight(start[0], start[1]);
  const hEnd = getTerrainHeight(end[0], end[1]);
  const slopeAngle = Math.atan2(hEnd - hStart, length);

  // Place a pair of architectural path bollards halfway along each route
  const bollardY = midY + 0.35;

  return (
    <group position={[midX, midY, midZ]} rotation={[0, angle, 0]}>
      <mesh rotation={[-slopeAngle, 0, 0]} receiveShadow>
        <boxGeometry args={[width, 0.14, length]} />
        <meshStandardMaterial
          map={paverTexture}
          color="#9aa3a8"
          roughness={0.82}
          metalness={0.12}
        />
      </mesh>
      <mesh position={[width / 2 + 0.09, 0.05, 0]} rotation={[-slopeAngle, 0, 0]} receiveShadow>
        <boxGeometry args={[0.14, 0.12, length]} />
        <meshStandardMaterial color="#454e54" roughness={0.75} />
      </mesh>
      <mesh position={[-width / 2 - 0.09, 0.05, 0]} rotation={[-slopeAngle, 0, 0]} receiveShadow>
        <boxGeometry args={[0.14, 0.12, length]} />
        <meshStandardMaterial color="#454e54" roughness={0.75} />
      </mesh>

      {/* Architectural Path Bollard Lights */}
      {[width / 2 + 0.25, -(width / 2 + 0.25)].map((bx, i) => (
        <group key={i} position={[bx, bollardY - midY, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.07, 0.09, 0.65, 8]} />
            <meshStandardMaterial color="#191D20" roughness={0.5} metalness={0.5} />
          </mesh>
          <mesh position={[0, 0.34, 0]}>
            <cylinderGeometry args={[0.06, 0.06, 0.08, 8]} />
            <meshStandardMaterial color="#C8F169" emissive="#C8F169" emissiveIntensity={1.2} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function Terrain({ reducedMotion, isMobile, lowQuality = false }) {
  const waterRef = useRef();
  const terrainTexture = useMemo(() => getTerrainGrainTexture(), []);
  const paverTexture = useMemo(() => getStonePaverTexture(), []);

  const islandGeometry = useMemo(() => {
    const segs = isMobile || lowQuality ? 44 : 68;
    const plane = new THREE.PlaneGeometry(ISLAND_RADIUS * 2.12, ISLAND_RADIUS * 2.12, segs, segs);
    plane.rotateX(-Math.PI / 2);

    const pos = plane.attributes.position;
    const colors = [];
    const baseGrass = new THREE.Color('#4a6940');
    const earthTone = new THREE.Color('#6f5b47');
    const sandTone = new THREE.Color('#bfa67e');
    const stoneTone = new THREE.Color('#32393f');

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const dist = Math.hypot(x, z);

      let y = getTerrainHeight(x, z);
      if (dist > ISLAND_RADIUS) {
        y -= (dist - ISLAND_RADIUS) * 0.95;
      }
      pos.setY(i, y);

      const c = baseGrass.clone();
      if (dist < 10) {
        c.lerp(stoneTone, 0.68);
      } else if (z < -20) {
        c.lerp(earthTone, 0.55);
      } else if (dist > ISLAND_RADIUS - 2.5) {
        c.lerp(sandTone, 0.85);
      }
      colors.push(c.r, c.g, c.b);
    }

    plane.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    plane.computeVertexNormals();
    return plane;
  }, [isMobile, lowQuality]);

  useFrame(({ clock }) => {
    if (waterRef.current && !reducedMotion && !lowQuality) {
      waterRef.current.position.y = -1.12 + Math.sin(clock.getElapsedTime() * 0.7) * 0.05;
    }
  });

  return (
    <group>
      {/* Textured Sculpted Island */}
      <mesh geometry={islandGeometry} receiveShadow>
        <meshStandardMaterial
          map={terrainTexture}
          bumpMap={terrainTexture}
          bumpScale={0.18}
          vertexColors
          roughness={0.9}
          metalness={0.04}
        />
      </mesh>

      {/* Island Rocky Cliff Skirt */}
      <mesh position={[0, -2.55, 0]} receiveShadow>
        <cylinderGeometry args={[ISLAND_RADIUS - 0.3, ISLAND_RADIUS - 4.2, 4.6, 56]} />
        <meshStandardMaterial color="#37322d" roughness={0.96} />
      </mesh>

      {/* Turquoise Coastal Shallow-Water Collar */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.06, 0]}>
        <ringGeometry args={[ISLAND_RADIUS - 0.5, ISLAND_RADIUS + 9.5, 64]} />
        <meshStandardMaterial color="#1f8aa3" transparent opacity={0.65} roughness={0.22} metalness={0.35} />
      </mesh>

      {/* Shoreline Foam Collar */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.0, 0]}>
        <ringGeometry args={[ISLAND_RADIUS - 0.6, ISLAND_RADIUS + 1.1, 64]} />
        <meshStandardMaterial color="#d9eff5" transparent opacity={0.45} roughness={0.45} />
      </mesh>

      {/* Surrounding Ocean Water */}
      <mesh ref={waterRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.12, 0]} receiveShadow>
        <circleGeometry args={[360, 72]} />
        <meshStandardMaterial
          color="#0f5f7a"
          roughness={0.14}
          metalness={0.68}
          transparent
          opacity={0.95}
        />
      </mesh>

      {/* Textured Stone Walkways */}
      {PATH_SEGMENTS.map((seg, idx) => (
        <PathSegment
          key={idx}
          start={seg.start}
          end={seg.end}
          width={seg.width}
          paverTexture={paverTexture}
        />
      ))}
    </group>
  );
}
