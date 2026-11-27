import { useEffect, useRef, useState } from 'react';

/**
 * Keyboard + Mobile Joystick input hook for character movement.
 */
export function useCharacterControls({ disabled = false, onEscape } = {}) {
  const keysRef = useRef({
    forward: false,
    backward: false,
    left: false,
    right: false,
  });
  const joystickRef = useRef({ x: 0, y: 0 });
  const [isMovingInput, setIsMovingInput] = useState(false);

  useEffect(() => {
    const updateMovingState = () => {
      const k = keysRef.current;
      const j = joystickRef.current;
      const active =
        k.forward || k.backward || k.left || k.right || Math.hypot(j.x, j.y) > 0.08;
      setIsMovingInput(active);
    };

    const handleKeyDown = (e) => {
      if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) {
        if (e.key === 'Escape' && onEscape) onEscape();
        return;
      }

      if (e.key === 'Escape') {
        e.preventDefault();
        onEscape?.();
        return;
      }

      if (disabled) return;

      switch (e.code) {
        case 'KeyW':
        case 'ArrowUp':
          keysRef.current.forward = true;
          break;
        case 'KeyS':
        case 'ArrowDown':
          keysRef.current.backward = true;
          break;
        case 'KeyA':
        case 'ArrowLeft':
          keysRef.current.left = true;
          break;
        case 'KeyD':
        case 'ArrowRight':
          keysRef.current.right = true;
          break;
        default:
          break;
      }
      updateMovingState();
    };

    const handleKeyUp = (e) => {
      switch (e.code) {
        case 'KeyW':
        case 'ArrowUp':
          keysRef.current.forward = false;
          break;
        case 'KeyS':
        case 'ArrowDown':
          keysRef.current.backward = false;
          break;
        case 'KeyA':
        case 'ArrowLeft':
          keysRef.current.left = false;
          break;
        case 'KeyD':
        case 'ArrowRight':
          keysRef.current.right = false;
          break;
        default:
          break;
      }
      updateMovingState();
    };

    const handleBlur = () => {
      keysRef.current = { forward: false, backward: false, left: false, right: false };
      joystickRef.current = { x: 0, y: 0 };
      setIsMovingInput(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleBlur);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleBlur);
    };
  }, [disabled, onEscape]);

  const setJoystickVector = (x, y) => {
    joystickRef.current = { x, y };
    setIsMovingInput(Math.hypot(x, y) > 0.08);
  };

  return {
    keysRef,
    joystickRef,
    setJoystickVector,
    isMovingInput,
  };
}
