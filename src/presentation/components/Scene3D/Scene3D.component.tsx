import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Stars } from '@react-three/drei';

import profileImg from '@/assets/img/profile2.png';

import { Scene3DAvatarGrid } from './Scene3DAvatarGrid';
import { CanvasWrapper } from './Scene3D.styles';
import { useWindowWidth } from '@/presentation/hooks';

export function Scene3D() {
  const width = useWindowWidth();
  const avatarScale = width < 768 ? 1.6 : 1.2;

  return (
    <CanvasWrapper>
      <Canvas camera={{ position: [0, 0, 10], fov: 55 }}>
        <color attach="background" args={['#0a0a1a']} />
        <ambientLight intensity={0.8} />
        <pointLight position={[10, 10, 10]} intensity={1.5} />
        <directionalLight position={[-5, 5, 5]} intensity={0.5} />

        <Stars radius={90} depth={60} count={4000} factor={4} fade speed={1} />

        <Suspense fallback={null}>
          <group position={[0, 0, 0]} scale={avatarScale}>
            <Scene3DAvatarGrid imageUrl={profileImg} />
          </group>
        </Suspense>
      </Canvas>
    </CanvasWrapper>
  );
}