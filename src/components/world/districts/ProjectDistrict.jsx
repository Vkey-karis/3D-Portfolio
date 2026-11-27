import React from 'react';
import { Text } from '@react-three/drei';
import { EcoTradeProject } from '../projects/EcoTradeProject';
import { SolarPumpProject } from '../projects/SolarPumpProject';
import { ViralLinkProject } from '../projects/ViralLinkProject';
import { ProBoostProject } from '../projects/ProBoostProject';
import { getTerrainHeight } from '../../../utils/movementUtils';

function CourtyardTreePad({ position }) {
  return (
    <group position={position}>
      {/* Illuminated Circular Planter Pad */}
      <mesh position={[0, 0.12, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[1.45, 1.6, 0.24, 24]} />
        <meshStandardMaterial color="#d8dde0" roughness={0.45} metalness={0.15} />
      </mesh>
      <mesh position={[0, 0.25, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.32, 1.46, 28]} />
        <meshStandardMaterial color="#68e1f5" emissive="#68e1f5" emissiveIntensity={1.1} />
      </mesh>
      {/* Sculptural Twisted Trunk */}
      <mesh position={[0, 1.15, 0]} castShadow>
        <cylinderGeometry args={[0.14, 0.26, 1.8, 8]} />
        <meshStandardMaterial color="#2c3338" roughness={0.6} metalness={0.3} />
      </mesh>
      {/* Stylized Canopy Clusters */}
      <mesh position={[0, 2.25, 0]} castShadow>
        <dodecahedronGeometry args={[0.95, 1]} />
        <meshStandardMaterial color="#5c7d56" roughness={0.78} />
      </mesh>
      <mesh position={[0.55, 2.45, 0.3]} castShadow>
        <dodecahedronGeometry args={[0.62, 1]} />
        <meshStandardMaterial color="#709468" roughness={0.78} />
      </mesh>
      <mesh position={[-0.45, 2.35, -0.35]} castShadow>
        <dodecahedronGeometry args={[0.55, 1]} />
        <meshStandardMaterial color="#4b6946" roughness={0.8} />
      </mesh>
    </group>
  );
}

export function ProjectDistrict({ activeInteractableId, reducedMotion }) {
  const y = getTerrainHeight(-29, 8);

  return (
    <group>
      {/* === EXPANDED ARCHITECTURAL PROJECT PLAZA (Largest District) === */}
      <group position={[-29.5, y, 8.5]}>
        {/* Main White/Slate Stepped Campus Plaza */}
        <mesh position={[0, 0.08, 0]} receiveShadow>
          <cylinderGeometry args={[11.2, 11.8, 0.18, 32]} />
          <meshStandardMaterial color="#2a3136" roughness={0.6} metalness={0.25} />
        </mesh>

        {/* Inner Illuminated Plaza Ring */}
        <mesh position={[0, 0.18, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[7.4, 7.68, 48]} />
          <meshStandardMaterial color="#68e1f5" emissive="#68e1f5" emissiveIntensity={0.65} />
        </mesh>

        {/* Illuminated Entry Promenade Bridge from Central Hub */}
        <group position={[10.5, 0.1, -0.5]}>
          <mesh receiveShadow>
            <boxGeometry args={[6.4, 0.18, 3.2]} />
            <meshStandardMaterial color="#cfd5d9" roughness={0.5} metalness={0.2} />
          </mesh>
          {/* Warm Amber Rail Strips */}
          {[-1.52, 1.52].map((rz, i) => (
            <mesh key={i} position={[0, 0.15, rz]}>
              <boxGeometry args={[6.2, 0.12, 0.12]} />
              <meshStandardMaterial color="#d87c28" emissive="#d87c28" emissiveIntensity={0.55} />
            </mesh>
          ))}
        </group>

        {/* Three Illuminated Courtyard Planter Pads */}
        <CourtyardTreePad position={[0, 0.12, -3.5]} />
        <CourtyardTreePad position={[-3.2, 0.12, 2.8]} />
        <CourtyardTreePad position={[3.2, 0.12, 2.8]} />

        <Text
          position={[0, 0.25, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          fontSize={0.75}
          color="#E9E6DF"
          anchorX="center"
        >
          PROJECT DISTRICT
        </Text>
      </group>

      {/* Four Distinct Project Installations */}
      <EcoTradeProject isHighlighted={activeInteractableId === 'project-ecotrade'} />
      <SolarPumpProject
        isHighlighted={activeInteractableId === 'project-solarpump'}
        reducedMotion={reducedMotion}
      />
      <ViralLinkProject
        isHighlighted={activeInteractableId === 'project-virallink'}
        reducedMotion={reducedMotion}
      />
      <ProBoostProject isHighlighted={activeInteractableId === 'project-proboost'} />
    </group>
  );
}
