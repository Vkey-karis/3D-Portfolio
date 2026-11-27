/**
 * Asset & WebGL capability helpers.
 */

export function isWebGLAvailable() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export function getDeviceCapability() {
  if (typeof window === 'undefined') {
    return { webglSupported: false, webgl2: false, lowEnd: true };
  }

  let webgl2 = false;
  let webglSupported = false;
  try {
    const canvas = document.createElement('canvas');
    webgl2 = Boolean(window.WebGL2RenderingContext && canvas.getContext('webgl2'));
    webglSupported =
      webgl2 ||
      Boolean(
        window.WebGLRenderingContext &&
          (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
      );
  } catch {
    webglSupported = false;
  }

  const deviceMemory = navigator.deviceMemory ?? 4;
  const cores = navigator.hardwareConcurrency ?? 4;
  const lowEnd = !webgl2 || deviceMemory <= 2 || cores <= 2;

  return { webglSupported, webgl2, lowEnd, deviceMemory, cores };
}

export function isMobileDevice() {
  if (typeof window === 'undefined') return false;
  return window.innerWidth < 768 || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
}
