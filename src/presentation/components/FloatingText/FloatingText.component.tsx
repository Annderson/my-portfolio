import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';
import * as S from './FloatingText.styles'


interface FloatingTextProps {
  text: string;
  position: [number, number, number];
  fontSize: number;
  color: string;
  amplitude?: number;
  align?: 'left' | 'center' | 'right'; // <-- Nova prop
}

export function FloatingText({
  text,
  position,
  fontSize,
  color,
  amplitude = 0.15,
  align = 'left', // <-- Padrão para esquerda
}: FloatingTextProps) {
  const ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.position.y =
        position[1] + Math.sin(clock.getElapsedTime() * 1.5) * amplitude;
    }
  });

  return (
    <group ref={ref} position={position}>
      <Text
        fontSize={fontSize}
        color={color}
        anchorX={align} // <-- Aplica o alinhamento
        anchorY="middle"
      >
        {text}
      </Text>
    </group>
  );
}