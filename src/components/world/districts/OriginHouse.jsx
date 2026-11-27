import React, { useMemo } from 'react';
import { Text } from '@react-three/drei';
import { getTerrainHeight } from '../../../utils/movementUtils';
import { getConcreteTexture, getWoodTexture } from '../../../utils/proceduralTextures';
import { ABOUT_DATA, PORTFOLIO_CONFIG } from '../../../data/portfolio';
import { Collider } from '../Collider';
import { InWorldScreen } from '../InWorldScreen';

/**
 * Origin House — About Me
 * Cozy stone-and-timber studio inspired by the reference:
 * - Stepped stone terrace & wooden front stairs
 * - Pitched terracotta/timber roof, stone chimney, climbing vine, and side tree
 * - Walkable open front doorway leading inside to a desk, computer, and wall story display
 */
export function OriginHouse({ activeInteractableId, lowQuality = false }) {
  const y = getTerrainHeight(22, -15);
  const isHighlighted = activeInteractableId === 'interact-origin-house';
  const stoneTex = useMemo(() => getConcreteTexture(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);

  return (
    <group position={[22, y, -15]}>
      {/* === STEPPED STONE TERRACE === */}
      <mesh position={[0, 0.14, 0.2]} receiveShadow castShadow>
        <boxGeometry args={[9.4, 0.28, 8.6]} />
        <meshStandardMaterial map={stoneTex} color="#6b6873" roughness={0.88} />
      </mesh>
      {/* Lower Front Landing Step */}
      <mesh position={[0, 0.06, 5.2]} receiveShadow>
        <boxGeometry args={[3.6, 0.12, 1.8]} />
        <meshStandardMaterial map={stoneTex} color="#5e5b66" roughness={0.9} />
      </mesh>
      {/* Wooden Front Entry Steps */}
      {[0, 1, 2].map((step) => (
        <mesh
          key={`step-${step}`}
          position={[0, 0.1 + step * 0.08, 4.75 - step * 0.35]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[2.1, 0.08, 0.34]} />
          <meshStandardMaterial color="#a66f46" roughness={0.78} />
        </mesh>
      ))}

      {/* === WARM WOODEN STUDIO FLOOR & WOVEN RUG === */}
      <mesh position={[0, 0.29, -0.3]} receiveShadow>
        <boxGeometry args={[6.6, 0.04, 5.8]} />
        <meshStandardMaterial map={woodTex} color="#8a5f3e" roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.315, -0.15]} receiveShadow>
        <boxGeometry args={[3.4, 0.015, 2.5]} />
        <meshStandardMaterial color="#3c4f58" roughness={0.92} />
      </mesh>
      <mesh position={[0, 0.32, -0.15]} receiveShadow>
        <boxGeometry args={[3.0, 0.015, 2.1]} />
        <meshStandardMaterial color="#c97848" roughness={0.92} />
      </mesh>

      {/* === WALLS (Back, Left, Right + Front Doorway Frame) === */}
      {/* Back Wall */}
      <mesh position={[0, 1.85, -3.1]} castShadow receiveShadow>
        <boxGeometry args={[6.8, 3.1, 0.32]} />
        <meshStandardMaterial map={stoneTex} color="#8f877e" roughness={0.85} />
      </mesh>
      {/* Left Wall */}
      <mesh position={[-3.3, 1.85, -0.3]} castShadow receiveShadow>
        <boxGeometry args={[0.32, 3.1, 5.6]} />
        <meshStandardMaterial map={stoneTex} color="#8a8279" roughness={0.85} />
      </mesh>
      {/* Right Wall */}
      <mesh position={[3.3, 1.85, -0.3]} castShadow receiveShadow>
        <boxGeometry args={[0.32, 3.1, 5.6]} />
        <meshStandardMaterial map={stoneTex} color="#8a8279" roughness={0.85} />
      </mesh>

      {/* Front Wall Flanking Sections (leaving wide open 2.4m doorway) */}
      <Collider type="box" position={[-2.25, 0, 2.5]} halfW={1.08} halfD={0.28} />
      <Collider type="box" position={[2.25, 0, 2.5]} halfW={1.08} halfD={0.28} />
      <mesh position={[-2.25, 1.85, 2.5]} castShadow receiveShadow>
        <boxGeometry args={[2.1, 3.1, 0.3]} />
        <meshStandardMaterial color="#b87648" roughness={0.8} />
      </mesh>
      <mesh position={[2.25, 1.85, 2.5]} castShadow receiveShadow>
        <boxGeometry args={[2.1, 3.1, 0.3]} />
        <meshStandardMaterial color="#b87648" roughness={0.8} />
      </mesh>

      {/* Stone Doorway Pillars & Lintel */}
      <mesh position={[-1.18, 1.65, 2.58]} castShadow>
        <boxGeometry args={[0.32, 2.8, 0.42]} />
        <meshStandardMaterial color="#aba59e" roughness={0.85} />
      </mesh>
      <mesh position={[1.18, 1.65, 2.58]} castShadow>
        <boxGeometry args={[0.32, 2.8, 0.42]} />
        <meshStandardMaterial color="#aba59e" roughness={0.85} />
      </mesh>
      <mesh position={[0, 3.1, 2.58]} castShadow>
        <boxGeometry args={[2.8, 0.42, 0.45]} />
        <meshStandardMaterial color="#aba59e" roughness={0.85} />
      </mesh>

      {/* === PITCHED TERRACOTTA / TIMBER ROOF === */}
      <group position={[0, 3.4, -0.3]}>
        {/* Left Roof Slope */}
        <mesh position={[-1.85, 0.72, 0]} rotation={[0, 0, 0.46]} castShadow receiveShadow>
          <boxGeometry args={[4.1, 0.2, 6.4]} />
          <meshStandardMaterial color="#c97848" roughness={0.68} />
        </mesh>
        {/* Right Roof Slope */}
        <mesh position={[1.85, 0.72, 0]} rotation={[0, 0, -0.46]} castShadow receiveShadow>
          <boxGeometry args={[4.1, 0.2, 6.4]} />
          <meshStandardMaterial color="#b8693c" roughness={0.68} />
        </mesh>
        {/* Roof Ridge Cap */}
        <mesh position={[0, 1.62, 0]} castShadow>
          <boxGeometry args={[0.6, 0.22, 6.5]} />
          <meshStandardMaterial color="#8d5333" roughness={0.75} />
        </mesh>
        {/* Front Gable Triangle Fill */}
        <mesh position={[0, 0.55, 2.8]} castShadow>
          <boxGeometry args={[3.4, 1.1, 0.24]} />
          <meshStandardMaterial color="#b87648" roughness={0.8} />
        </mesh>
      </group>

      {/* === SIDE STONE CHIMNEY & CLIMBING VINE === */}
      <group position={[3.65, 0.28, -1.6]}>
        <mesh position={[0, 1.4, 0]} castShadow>
          <boxGeometry args={[0.85, 2.8, 0.95]} />
          <meshStandardMaterial map={stoneTex} color="#a39c93" roughness={0.88} />
        </mesh>
        <mesh position={[0, 3.6, 0]} castShadow>
          <boxGeometry args={[0.58, 2.2, 0.65]} />
          <meshStandardMaterial map={stoneTex} color="#b2aba2" roughness={0.88} />
        </mesh>
        {/* Climbing Vine */}
        <mesh position={[-0.2, 1.5, 0.52]}>
          <boxGeometry args={[0.18, 2.2, 0.08]} />
          <meshStandardMaterial color="#4e7844" roughness={0.85} />
        </mesh>
      </group>

      {/* === WALKABLE INTERIOR: DESK, COMPUTER & MY STORY === */}
      <group position={[0, 0.3, -1.9]}>
        <Collider type="box" position={[0, 0, 0]} halfW={1.2} halfD={0.52} />
        <Collider type="circle" position={[0, 0, 0.92]} radius={0.35} />
        {/* Warm Interior Lamp Light */}
        {!lowQuality && (
          <pointLight position={[0, 2.1, 0.8]} intensity={3.2} distance={9} color="#ffdfb0" />
        )}

        {/* Wooden Desk */}
        <mesh position={[0, 0.72, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.3, 0.09, 0.95]} />
          <meshStandardMaterial map={woodTex} color="#b57c4e" roughness={0.62} />
        </mesh>
        {[-0.98, 0.98].map((lx, i) => (
          <mesh key={`dleg-${i}`} position={[lx, 0.36, 0]} castShadow>
            <boxGeometry args={[0.1, 0.72, 0.8]} />
            <meshStandardMaterial color="#2a2d30" roughness={0.5} metalness={0.5} />
          </mesh>
        ))}

        {/* Computer Monitor & Keyboard */}
        <mesh position={[0, 1.15, -0.22]} castShadow>
          <boxGeometry args={[1.05, 0.62, 0.06]} />
          <meshStandardMaterial
            color="#101315"
            emissive={isHighlighted ? '#C8F169' : '#3a7280'}
            emissiveIntensity={isHighlighted ? 0.9 : 0.45}
          />
        </mesh>
        <mesh position={[0, 0.84, -0.22]}>
          <boxGeometry args={[0.14, 0.16, 0.1]} />
          <meshStandardMaterial color="#2a2d30" metalness={0.6} />
        </mesh>
        <mesh position={[0, 0.78, 0.12]}>
          <boxGeometry args={[0.56, 0.03, 0.2]} />
          <meshStandardMaterial color="#191D20" roughness={0.4} />
        </mesh>

        {/* Desk Chair */}
        <mesh position={[0, 0.46, 0.85]} castShadow>
          <boxGeometry args={[0.55, 0.08, 0.52]} />
          <meshStandardMaterial color="#252b30" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.82, 1.08]} castShadow>
          <boxGeometry args={[0.52, 0.64, 0.08]} />
          <meshStandardMaterial color="#252b30" roughness={0.6} />
        </mesh>

        {/* Desk Lamp & Coffee Mug */}
        <group position={[-0.82, 0.77, -0.18]}>
          <mesh position={[0, 0.03, 0]} castShadow>
            <cylinderGeometry args={[0.1, 0.12, 0.06, 12]} />
            <meshStandardMaterial color="#2a2d30" metalness={0.6} roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.22, 0]} castShadow>
            <cylinderGeometry args={[0.02, 0.02, 0.38, 8]} />
            <meshStandardMaterial color="#2a2d30" metalness={0.6} roughness={0.4} />
          </mesh>
          <mesh position={[0.06, 0.38, 0.05]} rotation={[0.4, 0, -0.3]}>
            <coneGeometry args={[0.12, 0.16, 12]} />
            <meshStandardMaterial color="#e88b2e" emissive="#ffdfb0" emissiveIntensity={0.7} />
          </mesh>
        </group>
        <mesh position={[0.75, 0.82, 0.16]} castShadow>
          <cylinderGeometry args={[0.055, 0.05, 0.11, 10]} />
          <meshStandardMaterial color="#E9E6DF" roughness={0.35} />
        </mesh>

        {/* Left Wall Bookshelf */}
        <group position={[-2.9, 0.95, 0.2]}>
          <Collider type="box" halfW={0.35} halfD={0.8} />
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.42, 1.9, 1.5]} />
            <meshStandardMaterial color="#6e4b32" roughness={0.78} />
          </mesh>
          {[-0.45, 0.05, 0.55].map((sy, idx) => (
            <mesh key={`book-${idx}`} position={[0.05, sy, 0]}>
              <boxGeometry args={[0.26, 0.24, 1.1]} />
              <meshStandardMaterial color={idx === 1 ? '#C8F169' : '#4a6b7c'} roughness={0.7} />
            </mesh>
          ))}
        </group>

        {/* Right Wall Framed Window */}
        <group position={[3.12, 1.45, 0.3]}>
          <mesh>
            <boxGeometry args={[0.08, 1.05, 1.4]} />
            <meshStandardMaterial color="#68e1f5" emissive="#8be8ff" emissiveIntensity={0.45} roughness={0.2} />
          </mesh>
        </group>

        {/* Wall Story Screen Above Desk */}
        <InWorldScreen
          position={[0, 2.1, -0.92]}
          billboard={false}
          active={isHighlighted}
          width={3.6}
          height={2.15}
          eyebrow="Origin House // About Me"
          title={PORTFOLIO_CONFIG.ownerName}
          subtitle={`${PORTFOLIO_CONFIG.primaryTitle} · ${PORTFOLIO_CONFIG.location}`}
          body={ABOUT_DATA.summary}
          bullets={ABOUT_DATA.interests.slice(0, 3)}
          footer={PORTFOLIO_CONFIG.availability}
        />
      </group>

      {/* === EXTERIOR TREE ON TERRACE CORNER === */}
      <group position={[-4.0, 0.28, 2.4]}>
        <mesh position={[0, 0.85, 0]} castShadow>
          <cylinderGeometry args={[0.12, 0.18, 1.7, 7]} />
          <meshStandardMaterial color="#6e4b32" roughness={0.9} />
        </mesh>
        <mesh position={[0, 1.9, 0]} castShadow>
          <boxGeometry args={[1.45, 1.15, 1.35]} />
          <meshStandardMaterial color="#87a64b" roughness={0.82} />
        </mesh>
        <mesh position={[0.35, 2.35, -0.2]} castShadow>
          <boxGeometry args={[0.9, 0.75, 0.9]} />
          <meshStandardMaterial color="#9ab858" roughness={0.82} />
        </mesh>
      </group>

      {/* Exterior Sign */}
      <Text
        position={[0, 5.45, 2.6]}
        fontSize={0.42}
        color={isHighlighted ? '#C8F169' : '#E9E6DF'}
        anchorX="center"
        anchorY="middle"
      >
        ORIGIN HOUSE // ABOUT ME
      </Text>
    </group>
  );
}
