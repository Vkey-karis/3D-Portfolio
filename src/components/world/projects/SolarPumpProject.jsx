import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { getTerrainHeight } from '../../../utils/movementUtils';
import { getHexSolarTexture } from '../../../utils/proceduralTextures';
import { PROJECTS } from '../../../data/projects';
import { InWorldScreen } from '../InWorldScreen';

const PROJECT = PROJECTS.find((p) => p.id === 'project-solarpump');

/**
 * Solar Pump Monitoring Landmark
 * Features:
 * - Elevated 3x3 hexagonal solar array on a copper-collared steel mast with cross-foot base
 * - Skid-mounted amber/yellow industrial pump & generator assembly
 * - Control cabinet with animated telemetry screen
 * - Compact auxiliary generator unit & post-and-rail perimeter fence
 */
export function SolarPumpProject({ isHighlighted, reducedMotion }) {
  const flowRef = useRef();
  const telemetryPulseRef = useRef();
  const y = getTerrainHeight(-36, 2);
  const hexTexture = useMemo(() => getHexSolarTexture(), []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (flowRef.current && !reducedMotion) {
      flowRef.current.position.y = 0.65 + Math.sin(t * 3.2) * 0.14;
    }
    if (telemetryPulseRef.current && !reducedMotion) {
      telemetryPulseRef.current.material.emissiveIntensity = 0.75 + Math.sin(t * 4) * 0.35;
    }
  });

  // 3x3 panel grid offsets
  const panelGrid = useMemo(() => {
    const cells = [];
    for (let row = -1; row <= 1; row++) {
      for (let col = -1; col <= 1; col++) {
        cells.push([col * 1.48, row * 1.05]);
      }
    }
    return cells;
  }, []);

  return (
    <group position={[-36, y, 2]}>
      {/* Ground Work Pad */}
      <mesh position={[0, 0.04, 0]} receiveShadow>
        <boxGeometry args={[7.2, 0.08, 6.8]} />
        <meshStandardMaterial color="#4e463b" roughness={0.95} />
      </mesh>

      {/* === 1. ELEVATED 3x3 HEXAGONAL SOLAR ARRAY MAST === */}
      <group position={[1.4, 0.08, -1.6]}>
        {/* Cross-Foot Steel Base */}
        <mesh position={[0, 0.06, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.2, 0.12, 0.32]} />
          <meshStandardMaterial color="#4a5054" roughness={0.5} metalness={0.6} />
        </mesh>
        <mesh position={[0, 0.06, 0]} rotation={[0, Math.PI / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.2, 0.12, 0.32]} />
          <meshStandardMaterial color="#4a5054" roughness={0.5} metalness={0.6} />
        </mesh>

        {/* Central Steel Mast */}
        <mesh position={[0, 1.45, 0]} castShadow>
          <cylinderGeometry args={[0.2, 0.24, 2.8, 12]} />
          <meshStandardMaterial color="#676f75" roughness={0.45} metalness={0.65} />
        </mesh>

        {/* Copper / Amber Collar */}
        <mesh position={[0, 1.25, 0]} castShadow>
          <cylinderGeometry args={[0.26, 0.26, 0.65, 12]} />
          <meshStandardMaterial color="#b86b28" roughness={0.4} metalness={0.55} />
        </mesh>

        {/* Tilted 3x3 Solar Panel Frame */}
        <group position={[0, 2.95, 0.2]} rotation={[0.52, -0.25, 0]}>
          {/* Rear Support Beam */}
          <mesh position={[0, 0, -0.14]} castShadow>
            <boxGeometry args={[4.1, 0.18, 0.18]} />
            <meshStandardMaterial color="#3c4246" roughness={0.5} metalness={0.7} />
          </mesh>

          {panelGrid.map(([px, py], idx) => (
            <group key={idx} position={[px, py, 0]}>
              {/* Copper-Orange Metallic Frame */}
              <mesh castShadow receiveShadow>
                <boxGeometry args={[1.4, 0.98, 0.08]} />
                <meshStandardMaterial color="#b56422" roughness={0.38} metalness={0.6} />
              </mesh>
              {/* Hexagonal Blue Photovoltaic Surface */}
              <mesh position={[0, 0, 0.045]}>
                <planeGeometry args={[1.28, 0.86]} />
                <meshStandardMaterial
                  map={hexTexture}
                  roughness={0.14}
                  metalness={0.55}
                />
              </mesh>
            </group>
          ))}
        </group>
      </group>

      {/* === 2. SKID-MOUNTED AMBER INDUSTRIAL PUMP & GENERATOR UNIT === */}
      <group position={[-1.4, 0.08, 0.5]} rotation={[0, 0.15, 0]}>
        {/* Heavy Dark Steel Skid Base */}
        <mesh position={[0, 0.1, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.5, 0.2, 1.3]} />
          <meshStandardMaterial color="#1f2428" roughness={0.6} metalness={0.7} />
        </mesh>

        {/* Generator Drum (Left) */}
        <mesh position={[-0.95, 0.68, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.48, 0.48, 1.25, 16]} />
          <meshStandardMaterial color="#d89228" roughness={0.38} metalness={0.45} />
        </mesh>
        {/* Dark Ventilation Grille Band */}
        <mesh position={[-0.52, 0.68, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.495, 0.495, 0.34, 16]} />
          <meshStandardMaterial color="#23282b" roughness={0.7} metalness={0.6} />
        </mesh>
        {/* Top Terminal Box */}
        <mesh position={[-0.95, 1.2, 0]} castShadow>
          <boxGeometry args={[0.55, 0.28, 0.52]} />
          <meshStandardMaterial color="#e09c32" roughness={0.4} metalness={0.4} />
        </mesh>

        {/* Coupling Shaft */}
        <mesh position={[-0.1, 0.65, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.16, 0.16, 0.5, 12]} />
          <meshStandardMaterial color="#4c5459" roughness={0.4} metalness={0.8} />
        </mesh>

        {/* Pump / Engine Block (Right) */}
        <mesh position={[0.85, 0.72, 0]} castShadow>
          <boxGeometry args={[1.35, 0.92, 0.92]} />
          <meshStandardMaterial color="#cf8622" roughness={0.42} metalness={0.45} />
        </mesh>
        {/* Twin Gauge / Filter Cylinders on Top */}
        {[-0.22, 0.22].map((gz, i) => (
          <mesh key={i} position={[0.7, 1.32, gz]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.17, 0.17, 0.5, 12]} />
            <meshStandardMaterial color="#e3a136" roughness={0.35} metalness={0.5} />
          </mesh>
        ))}
        {/* Side Pipe Manifold */}
        <mesh position={[0.85, 0.95, 0.52]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.07, 0.07, 1.3, 8]} />
          <meshStandardMaterial color="#b86b28" roughness={0.45} metalness={0.6} />
        </mesh>
      </group>

      {/* === 3. INVERTER CONTROL CABINET & LIVE TELEMETRY SCREEN === */}
      <group position={[1.3, 0.08, 1.35]} rotation={[0, -0.2, 0]}>
        <mesh position={[0, 0.08, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.8, 0.16, 1.05]} />
          <meshStandardMaterial color="#1f2428" roughness={0.6} metalness={0.6} />
        </mesh>
        {/* Dark Inverter Housing */}
        <mesh position={[-0.4, 0.68, 0]} castShadow>
          <boxGeometry args={[0.85, 1.1, 0.85]} />
          <meshStandardMaterial color="#252b30" roughness={0.5} metalness={0.5} />
        </mesh>
        {/* Amber Pump Module */}
        <mesh position={[0.4, 0.58, 0]} castShadow>
          <boxGeometry args={[0.75, 0.88, 0.78]} />
          <meshStandardMaterial color="#d89228" roughness={0.4} metalness={0.45} />
        </mesh>
        {/* Telemetry Waveform Screen */}
        <mesh ref={telemetryPulseRef} position={[0.4, 0.72, 0.4]}>
          <planeGeometry args={[0.48, 0.28]} />
          <meshStandardMaterial
            color="#0b181f"
            emissive={isHighlighted ? '#C8F169' : '#39c2e6'}
            emissiveIntensity={0.85}
          />
        </mesh>
      </group>

      {/* === 4. WATER PIPE & ANIMATED SAMPLE FLOW === */}
      <group position={[-2.9, 0.08, 1.9]}>
        <mesh position={[0, 0.22, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.12, 0.12, 1.2, 10]} />
          <meshStandardMaterial color="#3c464d" roughness={0.45} metalness={0.7} />
        </mesh>
        <mesh ref={flowRef} position={[-0.5, 0.65, 0]}>
          <cylinderGeometry args={[0.16, 0.22, 0.6, 10]} />
          <meshStandardMaterial
            color="#4ec2df"
            emissive="#4ec2df"
            emissiveIntensity={0.5}
            transparent
            opacity={0.82}
          />
        </mesh>
      </group>

      {/* === 5. PERIMETER POST-AND-RAIL FENCE (Back & Right) === */}
      <group position={[0, 0.08, 0]}>
        {[-2.8, -1.4, 0, 1.4, 2.8].map((fx, i) => (
          <mesh key={`fp-${i}`} position={[fx, 0.38, -3.1]} castShadow>
            <boxGeometry args={[0.1, 0.76, 0.1]} />
            <meshStandardMaterial color="#6e5742" roughness={0.9} />
          </mesh>
        ))}
        <mesh position={[0, 0.6, -3.1]} castShadow>
          <boxGeometry args={[5.8, 0.08, 0.06]} />
          <meshStandardMaterial color="#7d644d" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.32, -3.1]} castShadow>
          <boxGeometry args={[5.8, 0.08, 0.06]} />
          <meshStandardMaterial color="#7d644d" roughness={0.9} />
        </mesh>
      </group>

      {/* In-World Screen */}
      <InWorldScreen
        position={[2.95, 1.95, 2.95]}
        rotation={[0, Math.PI / 4, 0]}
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
