import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Billboard, Text } from '@react-three/drei';
import { EXPERIENCES } from '../../../data/experience';
import { EDUCATION_DATA } from '../../../data/education';
import { getTerrainHeight } from '../../../utils/movementUtils';
import { getStonePaverTexture, getWoodTexture } from '../../../utils/proceduralTextures';
import { InWorldScreen } from '../InWorldScreen';

const POD_COLUMNS = Array.from({ length: 8 }, (_, i) => (i * Math.PI) / 4 + Math.PI / 8);

function OctagonalPod({
  position,
  eyebrow,
  title,
  subtitle,
  body,
  bullets = [],
  footer = '',
  isHighlighted,
  isFeatured = false,
  accentColor = '#58d4f0',
  lowQuality = false,
}) {
  const [x, , z] = position;
  const y = getTerrainHeight(x, z);
  const trimColor = isHighlighted ? '#C8F169' : isFeatured ? '#C8F169' : accentColor;
  const stoneTex = useMemo(() => getStonePaverTexture(), []);
  const woodTex = useMemo(() => getWoodTexture(), []);

  // Orient pod entrance toward central tower at [0, 0, -31]
  const angleToTower = Math.atan2(-x, -31 - z);

  return (
    <group position={[x, y, z]} rotation={[0, angleToTower, 0]}>
      {/* Stepped Octagonal Stone Plinth */}
      <mesh position={[0, 0.12, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[2.65, 2.9, 0.24, 8]} />
        <meshStandardMaterial map={stoneTex} color="#343b40" roughness={0.65} metalness={0.25} />
      </mesh>

      {/* Warm Interior Wood Floor */}
      <mesh position={[0, 0.26, 0]} receiveShadow>
        <cylinderGeometry args={[2.32, 2.38, 0.06, 8]} />
        <meshStandardMaterial map={woodTex} color="#7c573c" roughness={0.75} />
      </mesh>

      {/* Glowing Perimeter Floor Ring */}
      <mesh position={[0, 0.25, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.38, 2.52, 8]} />
        <meshStandardMaterial
          color={trimColor}
          emissive={trimColor}
          emissiveIntensity={isHighlighted ? 1.2 : 0.45}
        />
      </mesh>

      {/* 8 Slim Structural Corner Columns */}
      {POD_COLUMNS.map((ang, i) => (
        <mesh
          key={`col-${i}`}
          position={[Math.cos(ang) * 2.18, 1.25, Math.sin(ang) * 2.18]}
          castShadow
        >
          <cylinderGeometry args={[0.075, 0.09, 1.95, 8]} />
          <meshStandardMaterial color="#252c31" roughness={0.35} metalness={0.7} />
        </mesh>
      ))}

      {/* Translucent Glass Curtain Walls (open on front +Z face toward tower) */}
      {[1, 2, 3, 4, 5, 6].map((idx) => {
        const ang = (idx * Math.PI) / 4 + Math.PI / 4;
        return (
          <mesh
            key={`glass-${idx}`}
            position={[Math.sin(ang) * 2.12, 1.2, Math.cos(ang) * 2.12]}
            rotation={[0, ang, 0]}
          >
            <boxGeometry args={[1.55, 1.75, 0.04]} />
            <meshStandardMaterial
              color="#193340"
              emissive={trimColor}
              emissiveIntensity={isHighlighted ? 0.22 : 0.08}
              roughness={0.1}
              metalness={0.85}
              transparent
              opacity={0.24}
            />
          </mesh>
        );
      })}

      {/* === VISIBLE POD INTERIOR === */}
      {/* Exhibition Desk & Dual Monitors */}
      <group position={[0, 0.29, -0.55]}>
        <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.65, 0.72, 0.58]} />
          <meshStandardMaterial color="#20262b" roughness={0.45} metalness={0.55} />
        </mesh>
        <mesh position={[0, 0.8, 0]}>
          <boxGeometry args={[1.72, 0.06, 0.64]} />
          <meshStandardMaterial map={woodTex} color="#a87349" roughness={0.55} />
        </mesh>
        {/* Dual Glowing Monitors */}
        {[-0.4, 0.4].map((mx, mi) => (
          <mesh key={`mon-${mi}`} position={[mx, 1.15, -0.12]} rotation={[-0.1, mx < 0 ? 0.16 : -0.16, 0]}>
            <boxGeometry args={[0.65, 0.42, 0.035]} />
            <meshStandardMaterial
              color="#0b1820"
              emissive={trimColor}
              emissiveIntensity={isHighlighted ? 1.1 : 0.55}
            />
          </mesh>
        ))}
        {/* Interior Ergonomic Seat */}
        <mesh position={[0, 0.36, 0.65]} castShadow>
          <cylinderGeometry args={[0.24, 0.2, 0.36, 10]} />
          <meshStandardMaterial color="#2d343a" roughness={0.6} />
        </mesh>
      </group>

      {/* Back Wall Career Plaque */}
      <mesh position={[0, 1.35, -1.78]}>
        <boxGeometry args={[1.8, 0.85, 0.06]} />
        <meshStandardMaterial color="#15191c" roughness={0.4} metalness={0.5} />
      </mesh>
      <mesh position={[0, 1.8, -1.77]}>
        <boxGeometry args={[1.84, 0.04, 0.08]} />
        <meshStandardMaterial color={trimColor} emissive={trimColor} emissiveIntensity={1.0} />
      </mesh>

      {/* Side Holographic Pedestal */}
      <group position={[1.15, 0.29, 0.25]}>
        <mesh position={[0, 0.35, 0]} castShadow>
          <cylinderGeometry args={[0.22, 0.28, 0.7, 8]} />
          <meshStandardMaterial color="#262d33" roughness={0.4} metalness={0.6} />
        </mesh>
        <mesh position={[0, 0.92, 0]}>
          <octahedronGeometry args={[0.18, 0]} />
          <meshStandardMaterial
            color={trimColor}
            emissive={trimColor}
            emissiveIntensity={isHighlighted ? 1.4 : 0.7}
            wireframe
          />
        </mesh>
      </group>

      {/* Warm Interior Lamp Light */}
      {!lowQuality && (
        <pointLight
          position={[0, 1.95, 0]}
          color={isHighlighted ? '#C8F169' : '#ffdfb0'}
          intensity={isHighlighted ? 2.4 : 1.15}
          distance={5.5}
          decay={2}
        />
      )}

      {/* === OCTAGONAL ROOF CANOPY & SKYLIGHT === */}
      <mesh position={[0, 2.24, 0]} castShadow>
        <cylinderGeometry args={[2.15, 2.38, 0.18, 8]} />
        <meshStandardMaterial color="#22282d" roughness={0.45} metalness={0.55} />
      </mesh>
      <mesh position={[0, 2.34, 0]}>
        <cylinderGeometry args={[1.15, 1.3, 0.08, 8]} />
        <meshStandardMaterial
          color="#132229"
          emissive={trimColor}
          emissiveIntensity={0.45}
          transparent
          opacity={0.75}
        />
      </mesh>
      <mesh position={[0, 2.15, 0]}>
        <cylinderGeometry args={[2.36, 2.36, 0.06, 8]} />
        <meshStandardMaterial
          color={trimColor}
          emissive={trimColor}
          emissiveIntensity={isHighlighted ? 1.1 : 0.45}
        />
      </mesh>

      <InWorldScreen
        position={[0, 3.65, 0]}
        active={isHighlighted}
        width={4.2}
        height={2.5}
        accentColor={trimColor}
        eyebrow={eyebrow || 'Career Ridge // Experience'}
        title={title}
        subtitle={subtitle}
        body={body}
        bullets={bullets}
        footer={footer}
      />
    </group>
  );
}

function RadialWalkway({ from, to }) {
  const stoneTex = useMemo(() => getStonePaverTexture(), []);
  const dx = to[0] - from[0];
  const dz = to[2] - from[2];
  const length = Math.hypot(dx, dz);
  const angle = Math.atan2(dx, dz);
  const midX = (from[0] + to[0]) / 2;
  const midZ = (from[2] + to[2]) / 2;
  const hStart = getTerrainHeight(from[0], from[2]);
  const hEnd = getTerrainHeight(to[0], to[2]);
  const midY = (hStart + hEnd) / 2 + 0.16;
  const slope = Math.atan2(hEnd - hStart, length);

  return (
    <group position={[midX, midY, midZ]} rotation={[0, angle, 0]}>
      <mesh rotation={[-slope, 0, 0]} receiveShadow>
        <boxGeometry args={[1.6, 0.18, length]} />
        <meshStandardMaterial map={stoneTex} color="#525c63" roughness={0.62} metalness={0.25} />
      </mesh>
      <mesh position={[0.82, 0.08, 0]} rotation={[-slope, 0, 0]}>
        <boxGeometry args={[0.08, 0.1, length]} />
        <meshStandardMaterial color="#9aa5ad" roughness={0.4} metalness={0.6} />
      </mesh>
      <mesh position={[-0.82, 0.08, 0]} rotation={[-slope, 0, 0]}>
        <boxGeometry args={[0.08, 0.1, length]} />
        <meshStandardMaterial color="#9aa5ad" roughness={0.4} metalness={0.6} />
      </mesh>
    </group>
  );
}

export function CareerRidge({ activeInteractableId, reducedMotion, lowQuality = false }) {
  const coreRef = useRef();
  const towerPos = [0, 0, -31];
  const towerY = getTerrainHeight(towerPos[0], towerPos[2]);

  useFrame(({ clock }) => {
    if (coreRef.current && !reducedMotion) {
      coreRef.current.rotation.y = clock.getElapsedTime() * 0.28;
    }
  });

  const podTargets = [
    ...EXPERIENCES.map((e) => e.position3D),
    [0, 0, -40], // Academic Archive
  ];

  return (
    <group>
      {/* === CENTRAL TALL GLASS WIREFRAME MONOLITH TOWER (visible from Central Hub) === */}
      <group position={[towerPos[0], towerY, towerPos[2]]}>
        <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.2, 1.1, 4.2]} />
          <meshStandardMaterial color="#15191c" roughness={0.35} metalness={0.65} />
        </mesh>

        <mesh position={[0, 7.6, 0]} castShadow>
          <boxGeometry args={[3.2, 13.0, 3.2]} />
          <meshStandardMaterial
            color="#1b2a33"
            roughness={0.1}
            metalness={0.85}
            transparent
            opacity={0.42}
          />
        </mesh>

        {[
          [-1.6, -1.6],
          [1.6, -1.6],
          [-1.6, 1.6],
          [1.6, 1.6],
        ].map(([mx, mz], i) => (
          <mesh key={`mullion-${i}`} position={[mx, 7.6, mz]} castShadow>
            <boxGeometry args={[0.16, 13.1, 0.16]} />
            <meshStandardMaterial color="#101315" roughness={0.4} metalness={0.8} />
          </mesh>
        ))}

        {[3.2, 6.2, 9.2, 12.2, 14.1].map((ry, i) => (
          <mesh key={`ring-${i}`} position={[0, ry, 0]}>
            <boxGeometry args={[3.36, 0.14, 3.36]} />
            <meshStandardMaterial color="#101315" roughness={0.4} metalness={0.8} />
          </mesh>
        ))}

        <group ref={coreRef} position={[0, 7.5, 0]}>
          <mesh>
            <cylinderGeometry args={[1.05, 1.05, 11.4, 8, 10]} />
            <meshBasicMaterial color="#d8f0ff" wireframe transparent opacity={0.65} />
          </mesh>
          <mesh>
            <cylinderGeometry args={[0.45, 0.45, 11.8, 6, 6]} />
            <meshStandardMaterial
              color="#C8F169"
              emissive="#C8F169"
              emissiveIntensity={1.1}
              wireframe
            />
          </mesh>
        </group>

        <Billboard position={[0, 15.2, 0]}>
          <Text
            fontSize={0.55}
            color="#E9E6DF"
            outlineWidth={0.03}
            outlineColor="#101315"
            anchorX="center"
            anchorY="middle"
          >
            CAREER RIDGE // EXPERIENCE
          </Text>
        </Billboard>
      </group>

      {/* === RADIAL GEOMETRIC WALKWAYS === */}
      {podTargets.map((target, idx) => (
        <RadialWalkway key={`rw-${idx}`} from={towerPos} to={target} />
      ))}

      {/* === OCTAGONAL EXPERIENCE PODS === */}
      {EXPERIENCES.map((exp, idx) => (
        <OctagonalPod
          key={exp.id}
          position={exp.position3D}
          eyebrow={exp.dates || 'Career Experience'}
          title={exp.company}
          subtitle={exp.position}
          body={exp.summary}
          bullets={exp.responsibilities || []}
          footer={exp.isPendingDetails ? 'Details coming soon' : 'Full Details available below'}
          isHighlighted={activeInteractableId === exp.id}
          isFeatured={exp.id === 'exp-freshie-brands'}
          accentColor={idx % 2 === 0 ? '#58d4f0' : '#e88b2e'}
          lowQuality={lowQuality}
        />
      ))}

      {/* === OCTAGONAL ACADEMIC ARCHIVE POD (Education & Certifications) === */}
      <OctagonalPod
        position={[0, 0, -40]}
        eyebrow="Career Ridge // Education"
        title="Academic Archive"
        subtitle={`${EDUCATION_DATA.degrees[0].title} · ${EDUCATION_DATA.degrees[0].institution}`}
        body={`${EDUCATION_DATA.degrees[0].year} · ${EDUCATION_DATA.degrees[0].classification}\n${EDUCATION_DATA.degrees[1].title} — ${EDUCATION_DATA.degrees[1].institution}`}
        bullets={EDUCATION_DATA.certifications}
        footer={`Languages: ${EDUCATION_DATA.languages.join(' · ')}`}
        isHighlighted={activeInteractableId === 'interact-education-archive'}
        accentColor="#C8F169"
        lowQuality={lowQuality}
      />
    </group>
  );
}
