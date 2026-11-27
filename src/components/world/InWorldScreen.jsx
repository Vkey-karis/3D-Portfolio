import React, { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Billboard, Text } from '@react-three/drei';
import * as THREE from 'three';

export const ACTIVE_SCREEN_FOCUS = {
  active: false,
  worldPos: new THREE.Vector3(),
  worldNormal: new THREE.Vector3(0, 0, 1),
  billboard: true,
};

const _focusQuat = new THREE.Quaternion();

function truncateText(value, maxLen) {
  if (!value) return '';
  const clean = String(value).replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen - 1).trimEnd()}…`;
}

/**
 * Architectural 3D in-world display screen.
 * Shows a compact standby header from afar, and illuminates with full
 * structured details when the visitor approaches the station.
 */
export function InWorldScreen({
  position = [0, 3.6, 0],
  rotation = [0, 0, 0],
  billboard = true,
  stand = false,
  active = false,
  width = 4.5,
  height = 3.1,
  accentColor = '#C8F169',
  eyebrow = '',
  title = '',
  subtitle = '',
  body = '',
  bullets = [],
  footer = '',
}) {
  const frameColor = active ? accentColor : '#4dbde0';
  const screenHeight = active ? height : 1.0;
  const screenWidth = active ? width : Math.min(width, 3.2);
  const screenBottom = -screenHeight / 2;
  const groundOffset = -position[1];
  const screenGroupRef = useRef();

  useEffect(() => {
    return () => {
      if (active) {
        ACTIVE_SCREEN_FOCUS.active = false;
      }
    };
  }, [active]);

  useFrame(() => {
    if (!active || !screenGroupRef.current) return;
    screenGroupRef.current.getWorldPosition(ACTIVE_SCREEN_FOCUS.worldPos);
    if (billboard) {
      ACTIVE_SCREEN_FOCUS.worldNormal.set(0, 0, 1);
    } else {
      screenGroupRef.current.getWorldQuaternion(_focusQuat);
      ACTIVE_SCREEN_FOCUS.worldNormal.set(0, 0, 1).applyQuaternion(_focusQuat).normalize();
    }
    ACTIVE_SCREEN_FOCUS.billboard = billboard;
    ACTIVE_SCREEN_FOCUS.active = true;
  });

  const panelContent = (
    <group>
      {/* Solid Obsidian Backplate Housing */}
      <mesh position={[0, 0, -0.04]} userData={{ ignoreCameraOcclusion: true }}>
        <boxGeometry args={[screenWidth + 0.08, screenHeight + 0.08, 0.04]} />
        <meshStandardMaterial color="#151b20" roughness={0.35} metalness={0.75} />
      </mesh>

      {/* Obsidian Glass Screen Backing */}
      <mesh position={[0, 0, -0.015]} userData={{ ignoreCameraOcclusion: true }}>
        <planeGeometry args={[screenWidth, screenHeight]} />
        <meshStandardMaterial
          color="#0a1014"
          emissive={active ? '#0d1d24' : '#061015'}
          emissiveIntensity={active ? 0.55 : 0.25}
          transparent
          opacity={active ? 0.96 : 0.85}
        />
      </mesh>

      {/* Grounded Architectural Kiosk Pedestal */}
      {stand && groundOffset < screenBottom && (
        <group>
          {/* Base Plinth on Ground */}
          <mesh position={[0, groundOffset + 0.1, -0.04]} receiveShadow castShadow>
            <boxGeometry args={[2.1, 0.2, 0.72]} />
            <meshStandardMaterial color="#1c2228" roughness={0.4} metalness={0.65} />
          </mesh>
          {/* Accent Light Strip on Base */}
          <mesh position={[0, groundOffset + 0.21, 0.24]}>
            <boxGeometry args={[1.8, 0.03, 0.05]} />
            <meshStandardMaterial color={frameColor} emissive={frameColor} emissiveIntensity={active ? 1.2 : 0.55} />
          </mesh>
          {/* Twin Brushed-Steel Support Stanchions */}
          {[-0.72, 0.72].map((sx, idx) => {
            const postHeight = Math.max(0.2, screenBottom - (groundOffset + 0.2));
            return (
              <mesh
                key={idx}
                position={[sx, groundOffset + 0.2 + postHeight / 2, -0.04]}
                castShadow
              >
                <boxGeometry args={[0.1, postHeight, 0.12]} />
                <meshStandardMaterial color="#343e47" roughness={0.35} metalness={0.8} />
              </mesh>
            );
          })}
        </group>
      )}

      {/* Top & Bottom Neon Frame Rails */}
      <mesh position={[0, screenHeight / 2 + 0.03, 0]} userData={{ ignoreCameraOcclusion: true }}>
        <boxGeometry args={[screenWidth + 0.08, 0.045, 0.03]} />
        <meshStandardMaterial color={frameColor} emissive={frameColor} emissiveIntensity={active ? 1.2 : 0.5} />
      </mesh>
      <mesh position={[0, -screenHeight / 2 - 0.03, 0]} userData={{ ignoreCameraOcclusion: true }}>
        <boxGeometry args={[screenWidth + 0.08, 0.045, 0.03]} />
        <meshStandardMaterial color={frameColor} emissive={frameColor} emissiveIntensity={active ? 1.2 : 0.5} />
      </mesh>

      {/* Side Frame Rails when Active */}
      {active &&
        [-1, 1].map((side) => (
          <mesh
            key={side}
            position={[side * (screenWidth / 2 + 0.025), 0, 0]}
            userData={{ ignoreCameraOcclusion: true }}
          >
            <boxGeometry args={[0.04, screenHeight + 0.08, 0.03]} />
            <meshStandardMaterial color={frameColor} emissive={frameColor} emissiveIntensity={0.9} />
          </mesh>
        ))}

      {!active ? (
        <>
          {eyebrow && (
            <Text
              position={[0, 0.2, 0.01]}
              fontSize={0.13}
              color="#58d4f0"
              anchorX="center"
              anchorY="middle"
              maxWidth={screenWidth - 0.35}
            >
              {eyebrow.toUpperCase()}
            </Text>
          )}
          <Text
            position={[0, -0.04, 0.01]}
            fontSize={0.22}
            color="#E9E6DF"
            anchorX="center"
            anchorY="middle"
            maxWidth={screenWidth - 0.35}
          >
            {title}
          </Text>
          <Text
            position={[0, -0.28, 0.01]}
            fontSize={0.11}
            color="#A5B0B5"
            anchorX="center"
            anchorY="middle"
          >
            Walk closer to view on screen
          </Text>
        </>
      ) : (
        <>
          {/* Active Full Screen Readout */}
          {eyebrow && (
            <Text
              position={[-screenWidth / 2 + 0.24, screenHeight / 2 - 0.16, 0.01]}
              fontSize={0.115}
              color={accentColor}
              anchorX="left"
              anchorY="top"
              maxWidth={screenWidth - 0.48}
            >
              {truncateText(eyebrow.toUpperCase(), 60)}
            </Text>
          )}

          <Text
            position={[-screenWidth / 2 + 0.24, screenHeight / 2 - 0.35, 0.01]}
            fontSize={0.21}
            color="#E9E6DF"
            anchorX="left"
            anchorY="top"
            maxWidth={screenWidth - 0.48}
          >
            {truncateText(title, 42)}
          </Text>

          {subtitle && (
            <Text
              position={[-screenWidth / 2 + 0.24, screenHeight / 2 - 0.66, 0.01]}
              fontSize={0.115}
              lineHeight={1.24}
              color="#A5B0B5"
              anchorX="left"
              anchorY="top"
              maxWidth={screenWidth - 0.48}
            >
              {truncateText(subtitle, 105)}
            </Text>
          )}

          {body && (
            <Text
              position={[-screenWidth / 2 + 0.24, screenHeight / 2 - 1.08, 0.01]}
              fontSize={0.115}
              lineHeight={1.26}
              color="#E9E6DF"
              anchorX="left"
              anchorY="top"
              maxWidth={screenWidth - 0.48}
            >
              {truncateText(body, 160)}
            </Text>
          )}

          {(Array.isArray(bullets) ? bullets : []).slice(0, 3).map((item, idx) => (
            <Text
              key={idx}
              position={[
                -screenWidth / 2 + 0.26,
                screenHeight / 2 - 1.72 - idx * 0.34,
                0.01,
              ]}
              fontSize={0.105}
              lineHeight={1.22}
              color="#cfd7db"
              anchorX="left"
              anchorY="top"
              maxWidth={screenWidth - 0.52}
            >
              {`• ${truncateText(item, 76)}`}
            </Text>
          ))}

          {footer && (
            <Text
              position={[-screenWidth / 2 + 0.24, -screenHeight / 2 + 0.18, 0.01]}
              fontSize={0.105}
              color={accentColor}
              anchorX="left"
              anchorY="middle"
              maxWidth={screenWidth - 0.48}
            >
              {truncateText(footer, 76)}
            </Text>
          )}
        </>
      )}
    </group>
  );

  if (billboard) {
    return (
      <group ref={screenGroupRef} position={position}>
        <Billboard>{panelContent}</Billboard>
      </group>
    );
  }

  return (
    <group ref={screenGroupRef} position={position} rotation={rotation}>
      {panelContent}
    </group>
  );
}
