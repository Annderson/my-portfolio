import { useRef, useState, useMemo } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { TextureLoader, Group, MathUtils } from 'three';
import { useCursor } from '@react-three/drei';

interface AvatarGrid3DProps {
  imageUrl: string;
  position?: [number, number, number];
}

export function AvatarGrid3D({ imageUrl, position = [0, 0, 0] }: AvatarGrid3DProps) {
  const groupRef = useRef<Group>(null);
  const texture = useLoader(TextureLoader, imageUrl);
  
  const [hovered, setHovered] = useState(false);
  useCursor(hovered);

  // Configurações da grade
  const cols = 5;
  const rows = 6;

  // Calcula as posições e texturas de cada pedaço
  const tiles = useMemo(() => {
    const items = [];
    const tileWidth = 1 / cols;
    const tileHeight = 1 / rows;

    for (let x = 0; x < cols; x++) {
      for (let y = 0; y < rows; y++) {
        // Clona a textura para cada pedaço e ajusta o offset
        const clonedTexture = texture.clone();
        clonedTexture.needsUpdate = true;
        
        // Ajusta o recorte da textura
        clonedTexture.repeat.set(tileWidth, tileHeight);
        clonedTexture.offset.set(x * tileWidth, y * tileHeight);

        items.push({
          id: `${x}-${y}`,
          position: [
            (x - (cols - 1) / 2) * 0.5, // Espaçamento X
            (y - (rows - 1) / 2) * 0.5, // Espaçamento Y
            0
          ] as [number, number, number],
          texture: clonedTexture,
          baseX: x,
          baseY: y,
        });
      }
    }
    return items;
  }, [texture, cols, rows]);

  // Animação: Explosão suave ao passar o mouse
  useFrame(({ clock, pointer }) => {
    if (!groupRef.current) return;

    const t = clock.getElapsedTime();

    // Rotação global suave baseada no mouse
    const targetRotationX = -pointer.y * 0.2;
    const targetRotationY = pointer.x * 0.3;
    
    groupRef.current.rotation.x = MathUtils.lerp(groupRef.current.rotation.x, targetRotationX, 0.1);
    groupRef.current.rotation.y = MathUtils.lerp(groupRef.current.rotation.y, targetRotationY, 0.1);

    // Animando cada pedaço individualmente
    groupRef.current.children.forEach((child, index) => {
      const tile = tiles[index];
      if (!tile) return;

      // Efeito de onda (wave) + explosão
      const wave = Math.sin(t * 2 + tile.baseX * 0.5 + tile.baseY * 0.5) * 0.1;
      const explosion = hovered ? 0.8 : 0;
      
      // Move os pedaços no eixo Z (profundidade) e adiciona um pouco de rotação
      const targetZ = wave + explosion;
      
      child.position.z = MathUtils.lerp(child.position.z, targetZ, 0.1);
      
      // Rotação individual de cada cubo
      child.rotation.x = MathUtils.lerp(child.rotation.x, hovered ? Math.sin(t + index) * 0.5 : 0, 0.1);
      child.rotation.y = MathUtils.lerp(child.rotation.y, hovered ? Math.cos(t + index) * 0.5 : 0, 0.1);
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
        <mesh key={tile.id} position={tile.position}>
          {/* Damos uma leve espessura para parecer um bloco 3D */}
          <boxGeometry args={[0.46, 0.46, 0.5]} />
          
          {/* Materiais para as 6 faces do cubo. 
              Apenas a face da frente (index 4) recebe a textura recortada */}
          <meshStandardMaterial attach="material-0" color="#222" />
          <meshStandardMaterial attach="material-1" color="#222" />
          <meshStandardMaterial attach="material-2" color="#222" />
          <meshStandardMaterial attach="material-3" color="#222" />
          <meshStandardMaterial attach="material-4" map={tile.texture} roughness={0.2} />
          <meshStandardMaterial attach="material-5" color="#222" />
        </mesh>
      ))}
    </group>
  );
}