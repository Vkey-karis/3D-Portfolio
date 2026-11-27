import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { buildInteractables, getNearestDistrict } from '../../utils/interactionUtils';
import { getTerrainHeight } from '../../utils/movementUtils';

export function InteractionManager({
  characterRef,
  activeInteractableId,
  onActiveInteractableChange,
  onDistrictChange,
  isExploring,
}) {
  const interactables = useMemo(() => buildInteractables(), []);
  const lastInteractIdRef = useRef(null);
  const lastDistrictIdRef = useRef('landing-platform');

  useFrame(() => {
    if (!characterRef.current || !isExploring) return;
    const { x, z } = characterRef.current.position;

    let closest = null;
    let closestDist = Infinity;

    for (const item of interactables) {
      const dist = Math.hypot(x - item.position[0], z - item.position[2]);
      if (dist <= item.radius && dist < closestDist) {
        closest = item;
        closestDist = dist;
      }
    }

    const nextId = closest ? closest.id : null;
    if (nextId !== lastInteractIdRef.current) {
      lastInteractIdRef.current = nextId;
      onActiveInteractableChange?.(closest);
    }

    const district = getNearestDistrict(x, z);
    if (district && district.id !== lastDistrictIdRef.current) {
      lastDistrictIdRef.current = district.id;
      onDistrictChange?.(district);
    }
  });

  return (
    <group>
      {interactables.map((item) => {
        const y = getTerrainHeight(item.position[0], item.position[2]) + 0.08;
        const isActive = activeInteractableId === item.id;
        return (
          <mesh
            key={item.id}
            position={[item.position[0], y, item.position[2]]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <ringGeometry args={[0.7, 0.92, 24]} />
            <meshBasicMaterial
              color={isActive ? '#C8F169' : '#A5B0B5'}
              transparent
              opacity={isActive ? 0.85 : 0.25}
            />
          </mesh>
        );
      })}
    </group>
  );
}
