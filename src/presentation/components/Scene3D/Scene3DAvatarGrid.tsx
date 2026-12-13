import { useRef, useState, useMemo, useEffect } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { TextureLoader, Group, MathUtils } from 'three';
import { useCursor } from '@react-three/drei';
import type { Scene3DAvatarGridProps, TileData } from './Scene3D.types';

function seededRandom(seed: number) {
  const value = Math.sin(seed * 12.9898) * 43758.5453;
  return value - Math.floor(value);
}

export function Scene3DAvatarGrid({
  imageUrl,
  position = [0, 0, 0],
  introDuration = 1.4,
  introSpread = 3,
}: Scene3DAvatarGridProps) {
  const groupRef = useRef<Group>(null);
  const texture = useLoader(TextureLoader, imageUrl);

  const [hovered, setHovered] = useState(false);
  useCursor(hovered);

  const introProgress = useRef(0);
  const introComplete = useRef(false);

  const cols = 5;
  const rows = 6;

  // Calcula posições finais e iniciais (explodidas) de cada peça
  const tiles = useMemo<TileData[]>(() => {
    const items: TileData[] = [];
    const tileWidth = 1 / cols;
    const tileHeight = 1 / rows;

    for (let x = 0; x < cols; x++) {
      for (let y = 0; y < rows; y++) {
        const clonedTexture = texture.clone();
        clonedTexture.needsUpdate = true;
        clonedTexture.repeat.set(tileWidth, tileHeight);
        clonedTexture.offset.set(x * tileWidth, y * tileHeight);

        const finalPos: [number, number, number] = [
          (x - (cols - 1) / 2) * 0.5,
          (y - (rows - 1) / 2) * 0.5,
          0,
        ];

        // Posição inicial: afastada do centro em X, Y e Z,
        // com um pouco de aleatoriedade para parecer "explosão"
        const seed = x * rows + y;
        const dirX = finalPos[0] === 0 ? seededRandom(seed + 1) - 0.5 : Math.sign(finalPos[0]);
        const dirY = finalPos[1] === 0 ? seededRandom(seed + 2) - 0.5 : Math.sign(finalPos[1]);

        const startPos: [number, number, number] = [
          finalPos[0] + dirX * introSpread * (0.6 + seededRandom(seed + 3) * 0.6),
          finalPos[1] + dirY * introSpread * (0.6 + seededRandom(seed + 4) * 0.6),
          // Peças vêm de trás (Z negativo) ou da frente
          (seededRandom(seed + 5) - 0.5) * introSpread * 2,
        ];

        const distanceFromCenter = Math.hypot(
          x - (cols - 1) / 2,
          y - (rows - 1) / 2,
        );
        const maxDistance = Math.hypot(cols / 2, rows / 2);
        const delay = (distanceFromCenter / maxDistance) * 1;

        items.push({
          id: `${x}-${y}`,
          position: finalPos,
          startPosition: startPos,
          texture: clonedTexture,
          baseX: x,
          baseY: y,
          delay,
        });
      }
    }
    return items;
  }, [texture, cols, rows, introSpread]);

  // Reset do intro se a imagem mudar
  useEffect(() => {
    introProgress.current = 0;
    introComplete.current = false;
  }, [imageUrl]);

  useFrame(({ clock, pointer }, delta) => {
    if (!groupRef.current) return;

    const t = clock.getElapsedTime();

    // --- Animação de entrada (assemble) ---
    if (!introComplete.current) {
      // Avança o progresso global com base no delta (independente de FPS)
      introProgress.current = Math.min(
        introProgress.current + delta / introDuration,
        1,
      );
      if (introProgress.current >= 1) {
        introComplete.current = true;
      }
    }

    // --- Rotação global suave baseada no mouse ---
    const targetRotationX = -pointer.y * 0.2;
    const targetRotationY = pointer.x * 0.3;
    groupRef.current.rotation.x = MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotationX,
      0.1,
    );
    groupRef.current.rotation.y = MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotationY,
      0.1,
    );

    // --- Animação por peça ---
    groupRef.current.children.forEach((child, index) => {
      const tile = tiles[index];
      if (!tile) return;

      // Progresso individual com delay em cascata
      const rawProgress = MathUtils.clamp(
        (introProgress.current - tile.delay) / (1 - tile.delay),
        0,
        1,
      );
      // Easing: easeOutCubic (chega rápido, desacelera no fim)
      const eased = 1 - Math.pow(1 - rawProgress, 3);

      // Posição final considerando a montagem
      const finalX = tile.position[0];
      const finalY = tile.position[1];
      const finalZ = tile.position[2];

      const assembledX = MathUtils.lerp(tile.startPosition[0], finalX, eased);
      const assembledY = MathUtils.lerp(tile.startPosition[1], finalY, eased);
      const assembledZ = MathUtils.lerp(tile.startPosition[2], finalZ, eased);

      // Efeito de onda (idle) + explosão no hover
      const wave = Math.sin(t * 2 + tile.baseX * 0.5 + tile.baseY * 0.5) * 0.1;
      const explosion = hovered ? 0.8 : 0;
      const targetZ = wave + explosion + assembledZ;

      // No início, segue a posição da montagem; no fim, só a onda/explosão
      const targetX = assembledX;
      const targetY = assembledY;

      child.position.x = MathUtils.lerp(child.position.x, targetX, 0.25);
      child.position.y = MathUtils.lerp(child.position.y, targetY, 0.25);
      child.position.z = MathUtils.lerp(child.position.z, targetZ, 0.25);

      // Rotação individual: durante a montagem, gira; depois, só no hover
      const introSpin = (1 - eased) * Math.PI * 2; // 360° durante a montagem
      const hoverSpinX = hovered ? Math.sin(t + index) * 0.5 : 0;
      const hoverSpinY = hovered ? Math.cos(t + index) * 0.5 : 0;

      child.rotation.x = MathUtils.lerp(
        child.rotation.x,
        hoverSpinX + introSpin,
        0.15,
      );
      child.rotation.y = MathUtils.lerp(
        child.rotation.y,
        hoverSpinY + introSpin,
        0.15,
      );
    });
  });

  return (
    <group
      ref={groupRef}
      position={position}
      scale={1.5}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      {tiles.map((tile) => (
        <mesh key={tile.id} position={tile.startPosition}>
          <boxGeometry args={[0.46, 0.46, 0.5]} />
          <meshStandardMaterial attach="material-0" color="#222" />
          <meshStandardMaterial attach="material-1" color="#222" />
          <meshStandardMaterial attach="material-2" color="#222" />
          <meshStandardMaterial attach="material-3" color="#222" />
          <meshStandardMaterial
            attach="material-4"
            map={tile.texture}
            roughness={0.2}
          />
          <meshStandardMaterial attach="material-5" color="#222" />
        </mesh>
      ))}
    </group>
  );
}
