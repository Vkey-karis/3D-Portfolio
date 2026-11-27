import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getTerrainHeight, ISLAND_RADIUS, resolveMovementCollision } from '../../utils/movementUtils';

const MOVE_SPEED = 10.5;
const ROTATION_SPEED = 12;

const SKIN_TONE = '#5d3924';
const JUMPSUIT_ORANGE = '#d97828';
const VEST_SLATE = '#262c32';
const TEAL_TRIM = '#32b5ad';

/**
 * Stylized 24-year-old Kenyan engineer-explorer avatar:
 * - Warm chocolate skin tone, short dark hair, forehead goggles
 * - Orange jumpsuit with rolled sleeves, teal-trimmed utility vest & tools
 * - Crossbody satchel, fingerless gloves, knee pads, and brown boots
 * - Plays a friendly wave animation when first entering exploration
 */
export function Character({
  characterRef,
  keysRef,
  joystickRef,
  cameraYawRef,
  isDraggingRef,
  disabled,
  reducedMotion,
  isWaving,
  onPositionUpdate,
}) {
  const leftLegRef = useRef();
  const rightLegRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();
  const bodyGroupRef = useRef();

  const walkCycleRef = useRef(0);
  const targetAngleRef = useRef(Math.PI);

  useFrame((state, rawDelta) => {
    if (!characterRef.current) return;
    const delta = Math.min(rawDelta, 0.05);

    let moveX = 0;
    let moveZ = 0;

    if (!disabled) {
      const k = keysRef.current;
      const j = joystickRef.current;

      const forwardInput = (k.forward ? 1 : 0) - (k.backward ? 1 : 0) - j.y;
      const rightInput = (k.right ? 1 : 0) - (k.left ? 1 : 0) + j.x;

      if (Math.abs(forwardInput) > 0.01 || Math.abs(rightInput) > 0.01) {
        const yaw = cameraYawRef.current || 0;
        const sinY = Math.sin(yaw);
        const cosY = Math.cos(yaw);

        const rawX = -sinY * forwardInput + cosY * rightInput;
        const rawZ = -cosY * forwardInput - sinY * rightInput;
        const len = Math.hypot(rawX, rawZ);
        if (len > 0.001) {
          const clampLen = Math.min(1, len);
          moveX = (rawX / len) * clampLen;
          moveZ = (rawZ / len) * clampLen;
        }
      }
    }

    // Out-of-bounds respawn fallback to Central Hub
    const curPos = characterRef.current.position;
    if (curPos.y < -5 || Math.hypot(curPos.x, curPos.z) > ISLAND_RADIUS + 8) {
      curPos.set(0, getTerrainHeight(0, 0), 0);
    }

    const isMoving = Math.hypot(moveX, moveZ) > 0.02;

    if (isMoving) {
      const nextX = curPos.x + moveX * MOVE_SPEED * delta;
      const nextZ = curPos.z + moveZ * MOVE_SPEED * delta;
      const resolved = resolveMovementCollision(nextX, nextZ, curPos.x, curPos.z, curPos.y);

      characterRef.current.position.set(resolved.x, resolved.y, resolved.z);
      targetAngleRef.current = Math.atan2(moveX, moveZ);

      const currentRot = characterRef.current.rotation.y;
      let diff = targetAngleRef.current - currentRot;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      characterRef.current.rotation.y += diff * Math.min(1, ROTATION_SPEED * delta);

      // Smoothly auto-turn camera behind character when steering (unless user is dragging mouse)
      const k = keysRef.current;
      const j = joystickRef.current;
      const forwardInput = (k.forward ? 1 : 0) - (k.backward ? 1 : 0) - j.y;
      const rightInput = (k.right ? 1 : 0) - (k.left ? 1 : 0) + j.x;
      if (!isDraggingRef?.current && (Math.abs(rightInput) > 0.05 || forwardInput > 0.05)) {
        const desiredCamYaw = targetAngleRef.current + Math.PI;
        let camDiff = desiredCamYaw - (cameraYawRef.current || 0);
        while (camDiff > Math.PI) camDiff -= Math.PI * 2;
        while (camDiff < -Math.PI) camDiff += Math.PI * 2;
        cameraYawRef.current = (cameraYawRef.current || 0) + camDiff * Math.min(1, 1.85 * delta);
      }
    } else if (isWaving) {
      // Turn to face South (+Z) toward the camera while waving
      const currentRot = characterRef.current.rotation.y;
      let diff = 0 - currentRot;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      characterRef.current.rotation.y += diff * Math.min(1, 8 * delta);
    }

    if (!reducedMotion) {
      const t = state.clock.getElapsedTime();
      if (isMoving) {
        walkCycleRef.current += delta * 11;
        const swing = Math.sin(walkCycleRef.current) * 0.65;
        if (leftLegRef.current) leftLegRef.current.rotation.x = swing;
        if (rightLegRef.current) rightLegRef.current.rotation.x = -swing;
        if (leftArmRef.current) {
          leftArmRef.current.rotation.x = -swing * 0.7;
          leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0, delta * 10);
        }
        if (rightArmRef.current) {
          rightArmRef.current.rotation.x = swing * 0.7;
          rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, 0, delta * 10);
        }
        if (bodyGroupRef.current) {
          bodyGroupRef.current.position.y = Math.abs(Math.cos(walkCycleRef.current)) * 0.055;
        }
      } else if (isWaving) {
        const lerpFactor = Math.min(1, delta * 10);
        if (leftLegRef.current)
          leftLegRef.current.rotation.x = THREE.MathUtils.lerp(leftLegRef.current.rotation.x, 0, lerpFactor);
        if (rightLegRef.current)
          rightLegRef.current.rotation.x = THREE.MathUtils.lerp(rightLegRef.current.rotation.x, 0, lerpFactor);
        if (leftArmRef.current) {
          leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, 0, lerpFactor);
          leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, -0.08, lerpFactor);
        }
        if (rightArmRef.current) {
          rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, -0.25, lerpFactor);
          rightArmRef.current.rotation.z = THREE.MathUtils.lerp(
            rightArmRef.current.rotation.z,
            2.35 + Math.sin(t * 10) * 0.32,
            Math.min(1, delta * 14)
          );
        }
        if (bodyGroupRef.current) {
          bodyGroupRef.current.position.y = Math.sin(t * 4) * 0.03;
        }
      } else {
        const lerpFactor = Math.min(1, delta * 10);
        if (leftLegRef.current)
          leftLegRef.current.rotation.x = THREE.MathUtils.lerp(leftLegRef.current.rotation.x, 0, lerpFactor);
        if (rightLegRef.current)
          rightLegRef.current.rotation.x = THREE.MathUtils.lerp(rightLegRef.current.rotation.x, 0, lerpFactor);
        if (leftArmRef.current) {
          leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, 0, lerpFactor);
          leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0, lerpFactor);
        }
        if (rightArmRef.current) {
          rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, 0, lerpFactor);
          rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, 0, lerpFactor);
        }
        if (bodyGroupRef.current) {
          bodyGroupRef.current.position.y = Math.sin(t * 2.5) * 0.02;
        }
      }
    }

    onPositionUpdate?.(
      characterRef.current.position.x,
      characterRef.current.position.y,
      characterRef.current.position.z
    );
  });

  return (
    <group ref={characterRef} position={[0, 0.35, 29]} rotation={[0, Math.PI, 0]}>
      <group ref={bodyGroupRef}>
        {/* === TORSO: ORANGE JUMPSUIT + UTILITY VEST === */}
        <mesh position={[0, 1.15, 0]} castShadow receiveShadow>
          <capsuleGeometry args={[0.24, 0.36, 6, 12]} />
          <meshStandardMaterial color={JUMPSUIT_ORANGE} roughness={0.62} />
        </mesh>

        {/* Utility Vest */}
        <mesh position={[0, 1.18, 0]} castShadow>
          <cylinderGeometry args={[0.255, 0.25, 0.44, 12]} />
          <meshStandardMaterial color={VEST_SLATE} roughness={0.55} metalness={0.18} />
        </mesh>
        {/* Teal Vest Piping */}
        {[-0.14, 0.14].map((tx, i) => (
          <mesh key={`trim-${i}`} position={[tx, 1.18, 0.22]}>
            <boxGeometry args={[0.025, 0.42, 0.03]} />
            <meshStandardMaterial color={TEAL_TRIM} roughness={0.4} />
          </mesh>
        ))}

        {/* Vest Utility Pockets & Tools */}
        <mesh position={[-0.15, 1.1, 0.25]} castShadow>
          <boxGeometry args={[0.14, 0.14, 0.08]} />
          <meshStandardMaterial color="#353d44" roughness={0.6} />
        </mesh>
        <mesh position={[0.15, 1.12, 0.25]} castShadow>
          <boxGeometry args={[0.15, 0.15, 0.08]} />
          <meshStandardMaterial color="#353d44" roughness={0.6} />
        </mesh>
        {/* Miniature Wrench & Gear */}
        <mesh position={[-0.15, 1.24, 0.24]} rotation={[0, 0, 0.18]}>
          <boxGeometry args={[0.035, 0.14, 0.02]} />
          <meshStandardMaterial color="#c4ccd1" metalness={0.8} roughness={0.25} />
        </mesh>
        <mesh position={[0.16, 1.23, 0.24]}>
          <cylinderGeometry args={[0.045, 0.045, 0.02, 8]} />
          <meshStandardMaterial color="#c4ccd1" metalness={0.8} roughness={0.25} />
        </mesh>

        {/* Crossbody Satchel Strap & Hip Bag */}
        <mesh position={[0, 1.18, 0]} rotation={[0, 0, -0.62]}>
          <boxGeometry args={[0.055, 0.68, 0.52]} />
          <meshStandardMaterial color="#8f7b58" roughness={0.75} />
        </mesh>
        <mesh position={[-0.28, 0.88, 0.04]} castShadow>
          <boxGeometry args={[0.12, 0.28, 0.26]} />
          <meshStandardMaterial color="#9c9172" roughness={0.78} />
        </mesh>

        {/* Orange Collar & Chocolate Neck */}
        <mesh position={[0, 1.46, 0]}>
          <cylinderGeometry args={[0.16, 0.21, 0.1, 12]} />
          <meshStandardMaterial color={JUMPSUIT_ORANGE} roughness={0.6} />
        </mesh>
        <mesh position={[0, 1.54, 0]}>
          <cylinderGeometry args={[0.09, 0.1, 0.12, 10]} />
          <meshStandardMaterial color={SKIN_TONE} roughness={0.55} />
        </mesh>

        {/* === HEAD, HAIR, FACE & GOGGLES === */}
        <group position={[0, 1.77, 0]}>
          {/* Head (Warm Kenyan Chocolate Skin Tone) */}
          <mesh castShadow>
            <sphereGeometry args={[0.22, 16, 14]} />
            <meshStandardMaterial color={SKIN_TONE} roughness={0.52} metalness={0.05} />
          </mesh>

          {/* Textured Dark Hair Cap */}
          <mesh position={[0, 0.07, -0.02]} castShadow>
            <sphereGeometry args={[0.228, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.56]} />
            <meshStandardMaterial color="#171210" roughness={0.88} />
          </mesh>
          {/* Back/Side Taper */}
          <mesh position={[0, 0.01, -0.09]}>
            <sphereGeometry args={[0.215, 12, 10]} />
            <meshStandardMaterial color="#171210" roughness={0.88} />
          </mesh>

          {/* Eyes & Brows */}
          {[-0.075, 0.075].map((ex, i) => (
            <group key={`eye-${i}`} position={[ex, 0.0, 0.195]}>
              <mesh>
                <sphereGeometry args={[0.028, 8, 8]} />
                <meshStandardMaterial color="#f5f2eb" roughness={0.2} />
              </mesh>
              <mesh position={[0, 0, 0.015]}>
                <sphereGeometry args={[0.017, 8, 8]} />
                <meshStandardMaterial color="#1d130d" roughness={0.15} />
              </mesh>
              <mesh position={[0, 0.045, -0.005]} rotation={[0, 0, ex < 0 ? 0.08 : -0.08]}>
                <boxGeometry args={[0.065, 0.018, 0.02]} />
                <meshStandardMaterial color="#140e0b" roughness={0.8} />
              </mesh>
            </group>
          ))}

          {/* Forehead Engineer Goggles */}
          <group position={[0, 0.145, 0.145]} rotation={[-0.22, 0, 0]}>
            {/* Leather Strap */}
            <mesh position={[0, 0, -0.14]}>
              <cylinderGeometry args={[0.23, 0.23, 0.05, 16, 1, true]} />
              <meshStandardMaterial color="#6e4b32" roughness={0.7} />
            </mesh>
            {/* Left & Right Goggle Lenses */}
            {[-0.08, 0.08].map((gx, i) => (
              <group key={`gog-${i}`} position={[gx, 0, 0]}>
                <mesh rotation={[Math.PI / 2, 0, 0]}>
                  <cylinderGeometry args={[0.065, 0.065, 0.05, 12]} />
                  <meshStandardMaterial color="#754e33" roughness={0.5} />
                </mesh>
                <mesh position={[0, 0, 0.022]} rotation={[Math.PI / 2, 0, 0]}>
                  <cylinderGeometry args={[0.05, 0.05, 0.018, 12]} />
                  <meshStandardMaterial
                    color="#65d6db"
                    emissive="#45b5ba"
                    emissiveIntensity={0.45}
                    roughness={0.12}
                    metalness={0.5}
                  />
                </mesh>
              </group>
            ))}
          </group>
        </group>

        {/* === LEFT ARM (Rolled Sleeve + Chocolate Forearm + Bracelet + Glove) === */}
        <group ref={leftArmRef} position={[-0.34, 1.38, 0]}>
          <mesh position={[0, -0.11, 0]} castShadow>
            <capsuleGeometry args={[0.078, 0.16, 4, 8]} />
            <meshStandardMaterial color={JUMPSUIT_ORANGE} roughness={0.62} />
          </mesh>
          <mesh position={[0, -0.28, 0]} castShadow>
            <capsuleGeometry args={[0.062, 0.18, 4, 8]} />
            <meshStandardMaterial color={SKIN_TONE} roughness={0.55} />
          </mesh>
          {/* Wristband */}
          <mesh position={[0, -0.37, 0]}>
            <cylinderGeometry args={[0.068, 0.068, 0.04, 10]} />
            <meshStandardMaterial color="#785233" roughness={0.7} />
          </mesh>
          {/* Fingerless Glove */}
          <mesh position={[0, -0.43, 0]} castShadow>
            <boxGeometry args={[0.11, 0.1, 0.11]} />
            <meshStandardMaterial color="#433d56" roughness={0.65} />
          </mesh>
        </group>

        {/* === RIGHT ARM (Rolled Sleeve + Chocolate Forearm + Glove) === */}
        <group ref={rightArmRef} position={[0.34, 1.38, 0]}>
          <mesh position={[0, -0.11, 0]} castShadow>
            <capsuleGeometry args={[0.078, 0.16, 4, 8]} />
            <meshStandardMaterial color={JUMPSUIT_ORANGE} roughness={0.62} />
          </mesh>
          <mesh position={[0, -0.28, 0]} castShadow>
            <capsuleGeometry args={[0.062, 0.18, 4, 8]} />
            <meshStandardMaterial color={SKIN_TONE} roughness={0.55} />
          </mesh>
          {/* Fingerless Glove */}
          <mesh position={[0, -0.43, 0]} castShadow>
            <boxGeometry args={[0.11, 0.1, 0.11]} />
            <meshStandardMaterial color="#433d56" roughness={0.65} />
          </mesh>
        </group>

        {/* === LEFT LEG + KNEE PAD + BOOT === */}
        <group ref={leftLegRef} position={[-0.14, 0.78, 0]}>
          <mesh position={[0, -0.3, 0]} castShadow>
            <capsuleGeometry args={[0.095, 0.42, 4, 8]} />
            <meshStandardMaterial color={JUMPSUIT_ORANGE} roughness={0.68} />
          </mesh>
          <mesh position={[0, -0.32, 0.09]}>
            <boxGeometry args={[0.12, 0.14, 0.05]} />
            <meshStandardMaterial color="#4a5054" roughness={0.5} />
          </mesh>
          <mesh position={[0, -0.64, 0.03]} castShadow>
            <boxGeometry args={[0.18, 0.18, 0.28]} />
            <meshStandardMaterial color="#6e4d37" roughness={0.68} />
          </mesh>
          <mesh position={[0, -0.73, 0.03]}>
            <boxGeometry args={[0.19, 0.05, 0.3]} />
            <meshStandardMaterial color="#3a2a1e" roughness={0.8} />
          </mesh>
        </group>

        {/* === RIGHT LEG + KNEE PAD + BOOT === */}
        <group ref={rightLegRef} position={[0.14, 0.78, 0]}>
          <mesh position={[0, -0.3, 0]} castShadow>
            <capsuleGeometry args={[0.095, 0.42, 4, 8]} />
            <meshStandardMaterial color={JUMPSUIT_ORANGE} roughness={0.68} />
          </mesh>
          <mesh position={[0, -0.32, 0.09]}>
            <boxGeometry args={[0.12, 0.14, 0.05]} />
            <meshStandardMaterial color="#4a5054" roughness={0.5} />
          </mesh>
          <mesh position={[0, -0.64, 0.03]} castShadow>
            <boxGeometry args={[0.18, 0.18, 0.28]} />
            <meshStandardMaterial color="#6e4d37" roughness={0.68} />
          </mesh>
          <mesh position={[0, -0.73, 0.03]}>
            <boxGeometry args={[0.19, 0.05, 0.3]} />
            <meshStandardMaterial color="#3a2a1e" roughness={0.8} />
          </mesh>
        </group>
      </group>

      {/* Ground Position Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
        <ringGeometry args={[0.38, 0.5, 24]} />
        <meshBasicMaterial color="#C8F169" transparent opacity={0.28} />
      </mesh>
    </group>
  );
}
