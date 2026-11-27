/**
 * Lightweight terrain height, island boundary, and obstacle collision helpers.
 * Keeps character grounded and prevents walking through buildings or falling off the island.
 */

export const ISLAND_RADIUS = 45;
export const CHARACTER_RADIUS = 0.55;
export const MAX_STEP_HEIGHT = 0.35;
export const MAX_SLOPE_RAD = (38 * Math.PI) / 180;

/**
 * Dynamic runtime collider registry populated by <Collider> components
 * co-located alongside district and environment geometry.
 */
const COLLIDER_REGISTRY = new Map();

export function registerCollider(id, collider) {
  COLLIDER_REGISTRY.set(id, collider);
}

export function unregisterCollider(id) {
  COLLIDER_REGISTRY.delete(id);
}

/**
 * Base AABB/Cylinder obstacle list matching major 3D landmarks.
 * Each entry: { id, type: 'circle' | 'box', x, z, radius?, halfW?, halfD? }
 */
export const WORLD_COLLIDERS = [
  // Central Hub monument
  { id: 'hub-monument', type: 'circle', x: 0, z: 0, radius: 2.3 },
  // Origin House building walls (Northeast) — open front doorway so visitor can walk inside
  { id: 'origin-wall-back', type: 'box', x: 22, z: -18.2, halfW: 3.6, halfD: 0.45 },
  { id: 'origin-wall-left', type: 'box', x: 18.6, z: -15.2, halfW: 0.45, halfD: 3.1 },
  { id: 'origin-wall-right', type: 'box', x: 25.4, z: -15.2, halfW: 0.45, halfD: 3.1 },
  // Tech Workshop stations
  { id: 'tech-core', type: 'circle', x: -22, z: -15, radius: 1.6 },
  // Project District landmarks
  { id: 'proj-ecotrade-pavilion', type: 'box', x: -24, z: 0, halfW: 2.4, halfD: 2.2 },
  { id: 'proj-solarpump-station', type: 'box', x: -36, z: 2, halfW: 3.4, halfD: 3.2 },
  { id: 'proj-virallink-studio', type: 'box', x: -36, z: 15, halfW: 2.4, halfD: 2.2 },
  { id: 'proj-proboost-engine', type: 'box', x: -24, z: 17, halfW: 2.4, halfD: 2.2 },
  // Career Ridge central glass tower & octagonal pods
  { id: 'career-tower', type: 'box', x: 0, z: -31, halfW: 2.1, halfD: 2.1 },
  { id: 'career-freshie', type: 'circle', x: -8.5, z: -25.5, radius: 2.3 },
  { id: 'career-solar', type: 'circle', x: -8.5, z: -35.5, radius: 2.3 },
  { id: 'career-phone', type: 'circle', x: 8.5, z: -25.5, radius: 2.3 },
  { id: 'career-kna', type: 'circle', x: 8.5, z: -35.5, radius: 2.3 },
  { id: 'career-vantage', type: 'circle', x: -11.5, z: -30.5, radius: 2.3 },
  { id: 'career-edu', type: 'circle', x: 0, z: -40, radius: 2.6 },
  // Signal Station tower (East)
  { id: 'signal-tower', type: 'circle', x: 28, z: 8, radius: 2.4 },
  // Socials Centre kiosk (Southeast)
  { id: 'socials-centre', type: 'circle', x: 14, z: 14, radius: 1.6 },
];

/**
 * Deterministic terrain elevation function for smooth hills & raised districts.
 */
export function getTerrainHeight(x, z) {
  // Flat central plaza
  const distFromCenter = Math.hypot(x, z);
  if (distFromCenter < 10) return 0;

  // Career Ridge (North) gently rises
  const northBoost = z < -18 ? Math.min(2.4, (-z - 18) * 0.1) : 0;

  // Landing Platform (South) slightly elevated
  const southPlatform = z > 27 && Math.abs(x) < 7 ? 0.35 : 0;

  // Subtle organic undulation outside main paths
  const wave = Math.sin(x * 0.08) * Math.cos(z * 0.08) * 0.25;
  const edgeDrop = distFromCenter > ISLAND_RADIUS - 4 ? (distFromCenter - (ISLAND_RADIUS - 4)) * -0.15 : 0;

  return Math.max(-0.5, northBoost + southPlatform + wave * 0.5 + edgeDrop);
}

function resolveSingleCollider(x, z, col) {
  if (col.type === 'circle') {
    const dx = x - col.x;
    const dz = z - col.z;
    const dist = Math.hypot(dx, dz);
    const minDist = col.radius + CHARACTER_RADIUS;
    if (dist < minDist) {
      const nx = dist > 0.0001 ? dx / dist : 1;
      const nz = dist > 0.0001 ? dz / dist : 0;
      return {
        x: col.x + nx * minDist,
        z: col.z + nz * minDist,
      };
    }
  } else if (col.type === 'box') {
    const minX = col.x - col.halfW - CHARACTER_RADIUS;
    const maxX = col.x + col.halfW + CHARACTER_RADIUS;
    const minZ = col.z - col.halfD - CHARACTER_RADIUS;
    const maxZ = col.z + col.halfD + CHARACTER_RADIUS;

    if (x > minX && x < maxX && z > minZ && z < maxZ) {
      const overlapLeft = x - minX;
      const overlapRight = maxX - x;
      const overlapTop = z - minZ;
      const overlapBottom = maxZ - z;
      const minOverlap = Math.min(overlapLeft, overlapRight, overlapTop, overlapBottom);

      if (minOverlap === overlapLeft) return { x: minX, z };
      if (minOverlap === overlapRight) return { x: maxX, z };
      if (minOverlap === overlapTop) return { x, z: minZ };
      return { x, z: maxZ };
    }
  }
  return { x, z };
}

/**
 * Resolves 2D XZ position against island bounds, static & dynamic colliders,
 * and enforces step-height & slope limits.
 */
export function resolveMovementCollision(
  nextX,
  nextZ,
  currentX = nextX,
  currentZ = nextZ,
  currentY = null
) {
  let x = nextX;
  let z = nextZ;

  // Two passes prevent corner clipping when two solid colliders sit adjacent
  for (let pass = 0; pass < 2; pass += 1) {
    for (const col of WORLD_COLLIDERS) {
      ({ x, z } = resolveSingleCollider(x, z, col));
    }
    for (const col of COLLIDER_REGISTRY.values()) {
      ({ x, z } = resolveSingleCollider(x, z, col));
    }
  }

  // Keep inside island boundary (allow landing platform southern tip)
  const inLandingPad = Math.abs(x) < 6.5 && z >= 26 && z <= 36;
  if (!inLandingPad) {
    const r = Math.hypot(x, z);
    const maxR = ISLAND_RADIUS - 1.5;
    if (r > maxR) {
      x = (x / r) * maxR;
      z = (z / r) * maxR;
    }
  }

  const nextY = getTerrainHeight(x, z);

  // Enforce step height & max walkable slope when climbing
  if (currentY !== null) {
    const dy = nextY - currentY;
    const horizStep = Math.hypot(x - currentX, z - currentZ);
    if (dy > 0.001 && horizStep > 0.001) {
      if (dy > MAX_STEP_HEIGHT || Math.atan2(dy, horizStep) > MAX_SLOPE_RAD) {
        return { x: currentX, z: currentZ, y: currentY };
      }
    }
  }

  return { x, z, y: nextY };
}
