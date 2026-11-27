import React, { useEffect, useId, useRef } from 'react';
import * as THREE from 'three';
import { registerCollider, unregisterCollider } from '../../utils/movementUtils';

/**
 * Declarative collision authoring component.
 * Renders nothing visually; resolves its world-space XZ position on mount
 * and registers a solid circle or box collider with the movement registry.
 */
export function Collider({
  id,
  type = 'circle',
  position = [0, 0, 0],
  radius = 1,
  halfW = 1,
  halfD = 1,
}) {
  const autoId = useId();
  const colliderId = id || `col-${autoId}`;
  const groupRef = useRef(null);

  useEffect(() => {
    const group = groupRef.current;
    if (!group) return undefined;

    group.updateWorldMatrix(true, false);
    const worldPos = new THREE.Vector3();
    group.getWorldPosition(worldPos);

    registerCollider(colliderId, {
      id: colliderId,
      type,
      x: worldPos.x,
      z: worldPos.z,
      radius,
      halfW,
      halfD,
    });

    return () => {
      unregisterCollider(colliderId);
    };
  }, [colliderId, type, radius, halfW, halfD, position[0], position[1], position[2]]);

  return <group ref={groupRef} position={position} />;
}
