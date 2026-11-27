import React from 'react';
import { Billboard, Text } from '@react-three/drei';

/**
 * Architectural 3D in-world display screen.
 * Shows a compact standby header from afar, and illuminates with full
 * structured details when the visitor approaches the station.
 */
export function InWorldScreen({
  position = [0, 3.6, 0],
  rotation = [0, 0, 0],
  billboard = true,
  active = false,
  width = 4.4,
  height = 2.7,
  accentColor = '#C8F169',
  eyebrow = '',
  title = '',
  subtitle = '',
  body = '',
  bullets = [],
  footer = '',
}) {
  const frameColor = active ? accentColor : '#4dbde0';
  const screenHeight = active ? height : 0.92;
  const screenWidth = active ? width : Math.min(width, 3.2);

  const panelContent = (
    <group>
      {/* Obsidian Glass Screen Backing */}
      <mesh position={[0, 0, -0.02]} userData={{ ignoreCameraOcclusion: true }}>
        <planeGeometry args={[screenWidth, screenHeight]} />
        <meshStandardMaterial
          color="#0a1014"
          emissive={active ? '#0d1d24' : '#061015'}
          emissiveIntensity={active ? 0.55 : 0.25}
          transparent
          opacity={active ? 0.94 : 0.78}
        />
      </mesh>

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
              position={[-screenWidth / 2 + 0.22, screenHeight / 2 - 0.24, 0.01]}
              fontSize={0.13}
              color={accentColor}
              anchorX="left"
              anchorY="middle"
              maxWidth={screenWidth - 0.44}
            >
              {eyebrow.toUpperCase()}
            </Text>
          )}

          <Text
            position={[-screenWidth / 2 + 0.22, screenHeight / 2 - 0.5, 0.01]}
            fontSize={0.24}
            color="#E9E6DF"
            anchorX="left"
            anchorY="middle"
            maxWidth={screenWidth - 0.44}
          >
            {title}
          </Text>

          {subtitle && (
            <Text
              position={[-screenWidth / 2 + 0.22, screenHeight / 2 - 0.76, 0.01]}
              fontSize={0.13}
              color="#A5B0B5"
              anchorX="left"
              anchorY="middle"
              maxWidth={screenWidth - 0.44}
            >
              {subtitle}
            </Text>
          )}

          {body && (
            <Text
              position={[-screenWidth / 2 + 0.22, screenHeight / 2 - 1.05, 0.01]}
              fontSize={0.13}
              lineHeight={1.32}
              color="#E9E6DF"
              anchorX="left"
              anchorY="top"
              maxWidth={screenWidth - 0.44}
            >
              {body}
            </Text>
          )}

          {(Array.isArray(bullets) ? bullets : []).slice(0, 3).map((item, idx) => (
            <Text
              key={idx}
              position={[
                -screenWidth / 2 + 0.26,
                screenHeight / 2 - 1.62 - idx * 0.24,
                0.01,
              ]}
              fontSize={0.115}
              color="#cfd7db"
              anchorX="left"
              anchorY="top"
              maxWidth={screenWidth - 0.52}
            >
              {`• ${item}`}
            </Text>
          ))}

          {footer && (
            <Text
              position={[-screenWidth / 2 + 0.22, -screenHeight / 2 + 0.22, 0.01]}
              fontSize={0.115}
              color={accentColor}
              anchorX="left"
              anchorY="middle"
              maxWidth={screenWidth - 0.44}
            >
              {footer}
            </Text>
          )}
        </>
      )}
    </group>
  );

  if (billboard) {
    return (
      <Billboard position={position}>
        {panelContent}
      </Billboard>
    );
  }

  return (
    <group position={position} rotation={rotation}>
      {panelContent}
    </group>
  );
}
