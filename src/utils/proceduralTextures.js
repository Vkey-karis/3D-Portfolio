import * as THREE from 'three';

const textureCache = new Map();

function makeCanvas(size = 256) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  return canvas;
}

/**
 * Procedural stone paver texture for architectural walkways & plazas.
 */
export function getStonePaverTexture() {
  if (textureCache.has('paver')) return textureCache.get('paver');
  const canvas = makeCanvas(256);
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#2b3136';
  ctx.fillRect(0, 0, 256, 256);

  // Subtle stone grain
  for (let i = 0; i < 1800; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const v = 35 + Math.floor(Math.random() * 22);
    ctx.fillStyle = `rgb(${v},${v + 4},${v + 7})`;
    ctx.fillRect(x, y, 2, 2);
  }

  // Paver seams
  ctx.strokeStyle = 'rgba(12, 15, 17, 0.55)';
  ctx.lineWidth = 2;
  for (let y = 0; y < 256; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();

    const offset = (y / 64) % 2 === 0 ? 0 : 32;
    for (let x = offset; x < 256; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + 64);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 8);
  textureCache.set('paver', tex);
  return tex;
}

/**
 * Procedural organic highland grass/soil noise texture for terrain.
 */
export function getTerrainGrainTexture() {
  if (textureCache.has('terrain')) return textureCache.get('terrain');
  const canvas = makeCanvas(256);
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#c8c8c8';
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 4500; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const shade = 175 + Math.floor(Math.random() * 65);
    ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
    ctx.fillRect(x, y, 2, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(14, 14);
  textureCache.set('terrain', tex);
  return tex;
}

/**
 * Procedural architectural brushed concrete texture for buildings.
 */
export function getConcreteTexture() {
  if (textureCache.has('concrete')) return textureCache.get('concrete');
  const canvas = makeCanvas(256);
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#d4d4d4';
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 2400; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const v = 190 + Math.floor(Math.random() * 45);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(x, y, 2, 1);
  }

  // Subtle architectural panel lines
  ctx.strokeStyle = 'rgba(0,0,0,0.08)';
  ctx.lineWidth = 1;
  ctx.strokeRect(1, 1, 254, 126);
  ctx.strokeRect(1, 129, 254, 126);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  textureCache.set('concrete', tex);
  return tex;
}

/**
 * Procedural hexagonal blue-cyan photovoltaic cell texture for the 3x3 solar array.
 */
export function getHexSolarTexture() {
  if (textureCache.has('hex-solar')) return textureCache.get('hex-solar');
  const canvas = makeCanvas(256);
  const ctx = canvas.getContext('2d');

  // Deep photovoltaic navy-blue base
  ctx.fillStyle = '#0f2d47';
  ctx.fillRect(0, 0, 256, 256);

  const r = 22;
  const dx = r * 1.5;
  const dy = r * Math.sqrt(3);

  for (let row = -1; row < 10; row++) {
    for (let col = -1; col < 10; col++) {
      const cx = col * dx;
      const cy = row * dy + (col % 2 === 0 ? 0 : dy / 2);

      // Draw hexagon cell
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i;
        const px = cx + (r - 2) * Math.cos(angle);
        const py = cy + (r - 2) * Math.sin(angle);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();

      const grad = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
      grad.addColorStop(0, '#5bb5e8');
      grad.addColorStop(0.5, '#2f7db8');
      grad.addColorStop(1, '#1d5382');
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.strokeStyle = '#091826';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  textureCache.set('hex-solar', tex);
  return tex;
}

/**
 * Procedural organic wood-grain / bark texture for timber, furniture, and trees.
 */
export function getWoodTexture() {
  if (textureCache.has('wood')) return textureCache.get('wood');
  const canvas = makeCanvas(256);
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#8b6142';
  ctx.fillRect(0, 0, 256, 256);

  for (let y = 0; y < 256; y += 3) {
    const shade = Math.sin(y * 0.14) * 14 + (Math.random() - 0.5) * 18;
    const r = Math.max(40, Math.min(200, 139 + shade));
    const g = Math.max(30, Math.min(160, 97 + shade * 0.75));
    const b = Math.max(20, Math.min(130, 66 + shade * 0.55));
    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.fillRect(0, y, 256, 3);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  textureCache.set('wood', tex);
  return tex;
}
