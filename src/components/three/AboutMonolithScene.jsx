import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Sparkles } from '@react-three/drei';
import SceneErrorBoundary from './SceneErrorBoundary';

function ArchitecturalMonolith() {
  const outerRef = useRef();
  const innerRef = useRef();

  useFrame(({ pointer }, delta) => {
    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.32;
      outerRef.current.rotation.x += (pointer.y * 0.25 - outerRef.current.rotation.x) * 0.05;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.55;
      innerRef.current.rotation.z += delta * 0.25;
    }
  });

  return (
    <Float speed={1.8} floatIntensity={0.45}>
      <group ref={outerRef}>
        <mesh>
          <octahedronGeometry args={[2.1, 0]} />
          <meshStandardMaterial
            color="#0b1736"
            emissive="#00f0ff"
            emissiveIntensity={0.7}
            wireframe
          />
        </mesh>
        <mesh ref={innerRef}>
          <icosahedronGeometry args={[1.15, 0]} />
          <meshStandardMaterial
            color="#1a0b30"
            emissive="#ff2e93"
            emissiveIntensity={1.1}
            metalness={0.9}
            roughness={0.15}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2.4, 0.3, 0]}>
          <torusGeometry args={[2.75, 0.05, 8, 48]} />
          <meshBasicMaterial color="#9d4edd" />
        </mesh>
      </group>
    </Float>
  );
}

export default function AboutMonolithScene({ quality = 'high' }) {
  return (
    <SceneErrorBoundary>
      <Canvas
        dpr={quality === 'high' ? [1, 1.6] : [1, 1.1]}
        camera={{ position: [0, 0, 7.2], fov: 44 }}
        style={{ width: '100%', height: '100%' }}
      >
        <color attach="background" args={['#050918']} />
        <ambientLight intensity={0.6} />
        <pointLight position={[4, 5, 5]} intensity={24} color="#00f0ff" />
        <pointLight position={[-4, -4, 4]} intensity={20} color="#ff2e93" />
        <ArchitecturalMonolith />
        <Sparkles count={quality === 'high' ? 65 : 25} scale={[8, 8, 8]} size={1.8} color="#00f0ff" />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </SceneErrorBoundary>
  );
}
