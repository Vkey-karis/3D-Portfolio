import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { ACTIVE_SCREEN_FOCUS } from './InWorldScreen';

function isDescendantOf(obj, ancestor) {
  let curr = obj;
  while (curr) {
    if (curr === ancestor) return true;
    curr = curr.parent;
  }
  return false;
}

function shouldIgnoreOcclusion(obj, characterObj) {
  if (!obj.visible) return true;
  if (characterObj && isDescendantOf(obj, characterObj)) return true;
  if (obj.userData?.ignoreCameraOcclusion) return true;
  if (obj.isSprite) return true;

  const mat = obj.material;
  if (!mat) return true;

  if (Array.isArray(mat)) {
    return mat.every((m) => m.isShaderMaterial || (m.transparent && m.opacity < 0.85));
  }

  if (mat.isShaderMaterial) return true;
  if (mat.transparent && mat.opacity < 0.85) return true;

  return false;
}

/**
 * Smooth third-person camera controller with automatic interior view
 * when walking inside Origin House (About Me studio) and occlusion raycasting.
 */
export function CameraController({
  characterRef,
  cameraYawRef,
  isDraggingRef: externalDraggingRef,
  isExploring,
  disabled,
  reducedMotion,
}) {
  const { camera, gl, scene } = useThree();
  const pitchRef = useRef(0.45);
  const distanceRef = useRef(10.5);
  const internalDraggingRef = useRef(false);
  const isDraggingRef = externalDraggingRef || internalDraggingRef;
  const lastPointerRef = useRef({ x: 0, y: 0 });
  const lookAtTargetRef = useRef(new THREE.Vector3(0, 1.5, 29));

  const raycasterRef = useRef(new THREE.Raycaster());
  const rayOriginRef = useRef(new THREE.Vector3());
  const rayDirRef = useRef(new THREE.Vector3());
  const desiredPosRef = useRef(new THREE.Vector3());
  const desiredLookRef = useRef(new THREE.Vector3());
  const userOrbitedInFocusRef = useRef(false);
  const wasScreenFocusedRef = useRef(false);

  useEffect(() => {
    const dom = gl.domElement;

    const onPointerDown = (e) => {
      if (!isExploring || disabled) return;
      if (e.button !== 0 && e.button !== 2) return;
      isDraggingRef.current = true;
      if (ACTIVE_SCREEN_FOCUS.active) {
        userOrbitedInFocusRef.current = true;
      }
      lastPointerRef.current = { x: e.clientX, y: e.clientY };
    };

    const onPointerMove = (e) => {
      if (!isDraggingRef.current || !isExploring || disabled) return;
      const dx = e.clientX - lastPointerRef.current.x;
      const dy = e.clientY - lastPointerRef.current.y;
      lastPointerRef.current = { x: e.clientX, y: e.clientY };

      cameraYawRef.current -= dx * 0.0055;
      pitchRef.current = THREE.MathUtils.clamp(pitchRef.current + dy * 0.004, 0.14, 1.05);
    };

    const onPointerUp = () => {
      isDraggingRef.current = false;
    };

    const onWheel = (e) => {
      if (!isExploring || disabled) return;
      distanceRef.current = THREE.MathUtils.clamp(
        distanceRef.current + e.deltaY * 0.008,
        6,
        19
      );
    };

    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    dom.addEventListener('wheel', onWheel, { passive: true });

    return () => {
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      dom.removeEventListener('wheel', onWheel);
    };
  }, [gl, isExploring, disabled, cameraYawRef]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const damp = reducedMotion ? 1 : 1 - Math.exp(-6.5 * delta);

    if (!isExploring) {
      // Cinematic sweeping vista of the island from South
      const t = reducedMotion ? 0 : state.clock.getElapsedTime() * 0.12;
      const desiredPos = new THREE.Vector3(Math.sin(t) * 6, 16, 48);
      const desiredLook = new THREE.Vector3(0, 2, 0);
      camera.position.lerp(desiredPos, damp);
      lookAtTargetRef.current.lerp(desiredLook, damp);
      camera.lookAt(lookAtTargetRef.current);
      return;
    }

    if (!characterRef.current) return;
    const charPos = characterRef.current.position;
    const yaw = cameraYawRef.current;

    // Detect if character is inside Origin House (centered at x=22, z=-15)
    const isInsideOriginHouse =
      charPos.x >= 18.9 &&
      charPos.x <= 25.1 &&
      charPos.z >= -18.0 &&
      charPos.z <= -12.3;

    if (isInsideOriginHouse) {
      // Cozy interior camera: closer distance, lower ceiling-safe height, clamped inside walls
      const interiorDist = 3.1;
      const interiorPitch = THREE.MathUtils.clamp(pitchRef.current * 0.45, 0.08, 0.34);
      const horizDist = Math.cos(interiorPitch) * interiorDist;
      const vertDist = Math.sin(interiorPitch) * interiorDist;

      const camX = THREE.MathUtils.clamp(
        charPos.x + Math.sin(yaw) * horizDist,
        19.3,
        24.7
      );
      const camZ = THREE.MathUtils.clamp(
        charPos.z + Math.cos(yaw) * horizDist,
        -17.6,
        -12.5
      );
      const camY = THREE.MathUtils.clamp(
        charPos.y + 1.45 + vertDist,
        charPos.y + 1.5,
        charPos.y + 2.65
      );

      const desiredPos = new THREE.Vector3(camX, camY, camZ);
      const desiredLook = new THREE.Vector3(
        THREE.MathUtils.clamp(charPos.x, 19.8, 24.2),
        charPos.y + 1.45,
        THREE.MathUtils.clamp(charPos.z - 0.8, -17.6, -13.0)
      );

      camera.position.lerp(desiredPos, damp);
      lookAtTargetRef.current.lerp(desiredLook, damp);
      camera.lookAt(lookAtTargetRef.current);
      return;
    }

    // Auto-frame active InWorldScreen when standing near it (unless user manually orbited)
    if (!ACTIVE_SCREEN_FOCUS.active) {
      userOrbitedInFocusRef.current = false;
      wasScreenFocusedRef.current = false;
    } else if (!userOrbitedInFocusRef.current) {
      wasScreenFocusedRef.current = true;
      const targetPos = ACTIVE_SCREEN_FOCUS.worldPos;
      const desiredLook = desiredLookRef.current.copy(targetPos);
      let desiredPos;

      if (!ACTIVE_SCREEN_FOCUS.billboard) {
        desiredPos = desiredPosRef.current
          .copy(targetPos)
          .addScaledVector(ACTIVE_SCREEN_FOCUS.worldNormal, 5.1);
        desiredPos.y = Math.max(targetPos.y + 0.15, charPos.y + 1.5);
      } else {
        const horizDist = 6.2;
        desiredPos = desiredPosRef.current.set(
          targetPos.x + Math.sin(yaw) * horizDist,
          Math.max(targetPos.y + 0.5, charPos.y + 2.2),
          targetPos.z + Math.cos(yaw) * horizDist
        );
      }

      const focusDamp = reducedMotion ? 1 : 1 - Math.exp(-5.0 * delta);
      camera.position.lerp(desiredPos, focusDamp);
      lookAtTargetRef.current.lerp(desiredLook, focusDamp);
      camera.lookAt(lookAtTargetRef.current);
      return;
    }

    const pitch = pitchRef.current;
    const dist = distanceRef.current;

    const horizDist = Math.cos(pitch) * dist;
    const vertDist = Math.sin(pitch) * dist;

    const desiredPos = desiredPosRef.current.set(
      charPos.x + Math.sin(yaw) * horizDist,
      Math.max(charPos.y + 1.4, charPos.y + vertDist),
      charPos.z + Math.cos(yaw) * horizDist
    );

    const desiredLook = desiredLookRef.current.set(charPos.x, charPos.y + 1.45, charPos.z);

    // Occlusion raycast from character look target to desired camera position
    const rayOrigin = rayOriginRef.current.copy(desiredLook);
    const rayDir = rayDirRef.current.subVectors(desiredPos, rayOrigin);
    const maxDist = rayDir.length();
    let occluded = false;

    if (maxDist > 0.5) {
      rayDir.divideScalar(maxDist);
      const raycaster = raycasterRef.current;
      raycaster.set(rayOrigin, rayDir);
      raycaster.near = 0.25;
      raycaster.far = maxDist;

      const hits = raycaster.intersectObjects(scene.children, true);
      for (let i = 0; i < hits.length; i += 1) {
        if (!shouldIgnoreOcclusion(hits[i].object, characterRef.current)) {
          const safeDist = Math.max(1.3, hits[i].distance - 0.35);
          desiredPos.copy(rayOrigin).addScaledVector(rayDir, safeDist);
          occluded = true;
          break;
        }
      }
    }

    const posDamp = occluded && !reducedMotion ? 1 - Math.exp(-16 * delta) : damp;
    camera.position.lerp(desiredPos, posDamp);
    lookAtTargetRef.current.lerp(desiredLook, damp);
    camera.lookAt(lookAtTargetRef.current);
  });

  return null;
}
