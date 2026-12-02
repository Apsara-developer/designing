import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import SceneErrorBoundary from './SceneErrorBoundary';

// Generate crisp procedural skyscraper window emission texture
function createBuildingTexture(accentHex = '#00f0ff') {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#070e22';
  ctx.fillRect(0, 0, 128, 256);

  for (let y = 8; y < 248; y += 10) {
    for (let x = 8; x < 120; x += 12) {
      const lit = Math.random() > 0.35;
      if (lit) {
        ctx.fillStyle =
          Math.random() > 0.82 ? '#ff2e93' : Math.random() > 0.45 ? accentHex : '#38bdf8';
        ctx.globalAlpha = 0.35 + Math.random() * 0.65;
        ctx.fillRect(x, y, 7, 5);
      }
    }
  }
  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

// Generate glowing holographic billboard texture
function createHoloTexture(title, subtitle, color) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = 'rgba(4, 12, 32, 0.78)';
  ctx.fillRect(0, 0, 512, 192);

  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.strokeRect(6, 6, 500, 180);

  ctx.fillStyle = color;
  ctx.font = 'bold 38px Orbitron, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(title, 256, 86);

  ctx.fillStyle = '#e2e8f0';
  ctx.font = '20px JetBrains Mono, monospace';
  ctx.fillText(subtitle, 256, 134);

  const tex = new THREE.CanvasTexture(canvas);
  return tex;
}

function Skyscraper({ position, width, depth, height, color, tex, spire }) {
  return (
    <group position={position}>
      <mesh position={[0, height / 2, 0]}>
        <boxGeometry args={[width, height, depth]} />
        <meshStandardMaterial
          map={tex}
          emissiveMap={tex}
          emissive={new THREE.Color(color)}
          emissiveIntensity={0.65}
          metalness={0.82}
          roughness={0.22}
        />
      </mesh>
      {/* Glowing vertical neon edge strip */}
      <mesh position={[width / 2 + 0.04, height / 2, depth / 2 + 0.04]}>
        <boxGeometry args={[0.08, height, 0.08]} />
        <meshBasicMaterial color={color} />
      </mesh>
      {/* Crown ring */}
      <mesh position={[0, height + 0.12, 0]}>
        <boxGeometry args={[width * 0.82, 0.24, depth * 0.82]} />
        <meshStandardMaterial
          color="#0b1530"
          emissive={color}
          emissiveIntensity={1.1}
          metalness={0.9}
          roughness={0.15}
        />
      </mesh>
      {spire && (
        <mesh position={[0, height + 2.4, 0]}>
          <cylinderGeometry args={[0.04, 0.16, 4.5, 8]} />
          <meshBasicMaterial color={color} />
        </mesh>
      )}
    </group>
  );
}

function HoloBillboard({ position, rotationY, title, subtitle, color }) {
  const meshRef = useRef();
  const tex = useMemo(() => createHoloTexture(title, subtitle, color), [title, subtitle, color]);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(clock.elapsedTime * 1.4 + position[0]) * 0.28;
    }
  });

  return (
    <mesh ref={meshRef} position={position} rotation={[0, rotationY, 0]}>
      <planeGeometry args={[5.4, 2.0]} />
      <meshBasicMaterial map={tex} transparent opacity={0.88} side={THREE.DoubleSide} />
    </mesh>
  );
}

function FlyingVehicles({ count = 18 }) {
  const groupRef = useRef();
  const vehicles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      radius: 8 + (i % 5) * 4.2,
      speed: (i % 2 === 0 ? 1 : -1) * (0.28 + (i % 4) * 0.1),
      y: 4 + (i % 6) * 2.4,
      phase: (i / count) * Math.PI * 2,
      color: i % 3 === 0 ? '#00f0ff' : i % 3 === 1 ? '#ff2e93' : '#9d4edd',
    }));
  }, [count]);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.elapsedTime;
    groupRef.current.children.forEach((child, idx) => {
      const v = vehicles[idx];
      const angle = v.phase + t * v.speed;
      const x = Math.cos(angle) * v.radius;
      const z = Math.sin(angle) * (v.radius * 0.72) - 4;
      child.position.set(x, v.y + Math.sin(t * 2 + idx) * 0.25, z);
      const tangentAngle = angle + (v.speed > 0 ? Math.PI / 2 : -Math.PI / 2);
      child.rotation.y = -tangentAngle;
    });
  });

  return (
    <group ref={groupRef}>
      {vehicles.map((v, idx) => (
        <group key={idx}>
          <mesh>
            <boxGeometry args={[0.9, 0.2, 0.36]} />
            <meshStandardMaterial
              color="#0f172a"
              emissive={v.color}
              emissiveIntensity={1.6}
              metalness={0.8}
              roughness={0.2}
            />
          </mesh>
          <mesh position={[-0.7, 0, 0]}>
            <boxGeometry args={[0.6, 0.06, 0.14]} />
            <meshBasicMaterial color={v.color} transparent opacity={0.75} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function BioTree({ position, color = '#00ffa3' }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.75, 0]}>
        <cylinderGeometry args={[0.08, 0.15, 1.5, 6]} />
        <meshStandardMaterial color="#182742" metalness={0.6} roughness={0.4} />
      </mesh>
      <Float speed={2} floatIntensity={0.25}>
        <mesh position={[0, 1.8, 0]}>
          <icosahedronGeometry args={[0.72, 1]} />
          <meshStandardMaterial
            color="#042f2e"
            emissive={color}
            emissiveIntensity={0.85}
            wireframe={false}
            roughness={0.3}
          />
        </mesh>
      </Float>
    </group>
  );
}

function WindTurbine({ position }) {
  const rotorRef = useRef();
  useFrame((_, delta) => {
    if (rotorRef.current) rotorRef.current.rotation.z += delta * 1.4;
  });

  return (
    <group position={position}>
      <mesh position={[0, 4.5, 0]}>
        <cylinderGeometry args={[0.12, 0.24, 9, 10]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.2} />
      </mesh>
      <group ref={rotorRef} position={[0, 8.9, 0.22]}>
        {[0, 2.094, 4.188].map((rot, idx) => (
          <mesh key={idx} rotation={[0, 0, rot]} position={[0, 0, 0]}>
            <boxGeometry args={[0.14, 3.2, 0.05]} />
            <meshStandardMaterial color="#e2e8f0" emissive="#00f0ff" emissiveIntensity={0.35} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function ElevatedMetroLoop() {
  const podRef = useRef();
  useFrame(({ clock }) => {
    if (!podRef.current) return;
    const t = clock.elapsedTime * 0.55;
    podRef.current.position.x = Math.cos(t) * 16;
    podRef.current.position.z = Math.sin(t) * 11 - 2;
    podRef.current.rotation.y = -t;
  });

  return (
    <group>
      {/* Glowing elevated track */}
      <mesh position={[0, 2.2, -2]} rotation={[Math.PI / 2, 0, 0]} scale={[1.45, 1, 1]}>
        <torusGeometry args={[11, 0.14, 8, 72]} />
        <meshBasicMaterial color="#2979ff" />
      </mesh>
      {/* Moving MagLev Pod */}
      <mesh ref={podRef} position={[16, 2.45, -2]}>
        <boxGeometry args={[1.1, 0.45, 2.8]} />
        <meshStandardMaterial
          color="#e0f2fe"
          emissive="#00f0ff"
          emissiveIntensity={1.6}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>
    </group>
  );
}

function CityWorld({ scrollProgress = 0, quality = 'high' }) {
  const rootRef = useRef();
  const mouseLightRef = useRef();

  const textures = useMemo(
    () => ({
      cyan: createBuildingTexture('#00f0ff'),
      violet: createBuildingTexture('#9d4edd'),
      blue: createBuildingTexture('#2979ff'),
      emerald: createBuildingTexture('#00ffa3'),
    }),
    []
  );

  const buildings = useMemo(
    () => [
      { pos: [-14, 0, -14], w: 3.4, d: 3.4, h: 21, c: '#00f0ff', t: 'cyan', spire: true },
      { pos: [-9, 0, -17], w: 2.8, d: 2.8, h: 15, c: '#9d4edd', t: 'violet', spire: false },
      { pos: [-4, 0, -14], w: 3.6, d: 3.2, h: 26, c: '#2979ff', t: 'blue', spire: true },
      { pos: [2, 0, -16], w: 4.2, d: 3.8, h: 29, c: '#00f0ff', t: 'cyan', spire: true },
      { pos: [8, 0, -14], w: 3.2, d: 3.0, h: 19, c: '#9d4edd', t: 'violet', spire: false },
      { pos: [14, 0, -15], w: 3.6, d: 3.4, h: 22, c: '#00ffa3', t: 'emerald', spire: true },
      { pos: [-16, 0, -6], w: 3.0, d: 3.0, h: 13, c: '#2979ff', t: 'blue', spire: false },
      { pos: [-11, 0, -7], w: 2.6, d: 2.6, h: 17, c: '#00f0ff', t: 'cyan', spire: true },
      { pos: [11, 0, -7], w: 2.8, d: 2.8, h: 16, c: '#00ffa3', t: 'emerald', spire: false },
      { pos: [17, 0, -6], w: 3.2, d: 3.2, h: 14, c: '#9d4edd', t: 'violet', spire: false },
      { pos: [-13, 0, 2], w: 2.6, d: 2.4, h: 11, c: '#9d4edd', t: 'violet', spire: false },
      { pos: [13, 0, 2], w: 2.6, d: 2.4, h: 12, c: '#00f0ff', t: 'cyan', spire: false },
      { pos: [-7, 0, -21], w: 3.8, d: 3.8, h: 24, c: '#00f0ff', t: 'cyan', spire: true },
      { pos: [6, 0, -22], w: 4.0, d: 3.6, h: 27, c: '#ff2e93', t: 'violet', spire: true },
    ],
    []
  );

  useFrame(({ camera, pointer, clock }) => {
    // Smooth mouse-responsive camera parallax + scroll-based elevation
    const targetX = pointer.x * 3.2;
    const targetY = 9.5 + pointer.y * 1.4 - scrollProgress * 4.5;
    const targetZ = 21 - scrollProgress * 11;

    camera.position.x += (targetX - camera.position.x) * 0.045;
    camera.position.y += (targetY - camera.position.y) * 0.045;
    camera.position.z += (targetZ - camera.position.z) * 0.045;
    camera.lookAt(pointer.x * 1.5, 6.2 - scrollProgress * 2.5, -9);

    if (mouseLightRef.current) {
      mouseLightRef.current.position.x = pointer.x * 14;
      mouseLightRef.current.position.y = 10 + Math.sin(clock.elapsedTime) * 1.2;
    }
  });

  return (
    <group ref={rootRef}>
      <fogExp2 attach="fog" args={['#050a1b', 0.021]} />

      <ambientLight intensity={0.45} color="#3b5998" />
      <directionalLight position={[18, 28, 12]} intensity={1.1} color="#8be9fd" />
      <pointLight ref={mouseLightRef} position={[0, 10, 6]} intensity={40} distance={36} color="#00f0ff" />
      <pointLight position={[-14, 14, -12]} intensity={35} distance={32} color="#9d4edd" />
      <pointLight position={[14, 12, -10]} intensity={28} distance={30} color="#ff2e93" />

      {/* Ground Mirror Plane + Glowing Highway Grid */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -4]}>
        <planeGeometry args={[120, 120]} />
        <meshStandardMaterial color="#040814" metalness={0.85} roughness={0.28} />
      </mesh>
      <gridHelper args={[90, 45, '#00f0ff', '#10244a']} position={[0, 0.03, -4]} />

      {/* Glowing Roads */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, -2]}>
        <planeGeometry args={[2.2, 60]} />
        <meshBasicMaterial color="#00f0ff" transparent opacity={0.28} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, -2]}>
        <planeGeometry args={[60, 1.8]} />
        <meshBasicMaterial color="#9d4edd" transparent opacity={0.24} />
      </mesh>

      {/* Skyscrapers */}
      {buildings.map((b, i) => (
        <Skyscraper
          key={i}
          position={b.pos}
          width={b.w}
          depth={b.d}
          height={b.h}
          color={b.c}
          tex={textures[b.t]}
          spire={b.spire}
        />
      ))}

      {/* Holographic Advertisements */}
      <HoloBillboard
        position={[-7, 12.5, -10]}
        rotationY={0.35}
        title="NOVACRAFT 2050"
        subtitle="ARCHITECTING TOMORROW"
        color="#00f0ff"
      />
      <HoloBillboard
        position={[7.5, 14, -10]}
        rotationY={-0.35}
        title="FUTURE MUSEUM"
        subtitle="SPACE · AI · EVOLUTION"
        color="#ff2e93"
      />
      <HoloBillboard
        position={[0, 18.5, -15]}
        rotationY={0}
        title="ZERO-CARBON GRID"
        subtitle="SOLAR & QUANTUM CORE"
        color="#00ffa3"
      />

      {/* Elevated Smart Transit */}
      <ElevatedMetroLoop />

      {/* Flying Vehicles */}
      <FlyingVehicles count={quality === 'high' ? 18 : 9} />

      {/* Green Energy Wind Turbines & Bioluminescent Trees */}
      <WindTurbine position={[19, 0, -10]} />
      <WindTurbine position={[21, 0, -2]} />
      <BioTree position={[-4.5, 0, 4]} color="#00ffa3" />
      <BioTree position={[4.5, 0, 4]} color="#00f0ff" />
      <BioTree position={[-8.5, 0, 1]} color="#00ffa3" />
      <BioTree position={[8.5, 0, 1]} color="#00ffa3" />

      {/* Floating Digital Particles */}
      <Sparkles
        count={quality === 'high' ? 180 : 75}
        scale={[38, 22, 34]}
        position={[0, 10, -6]}
        size={2.4}
        speed={0.45}
        color="#00f0ff"
      />
      <Sparkles
        count={quality === 'high' ? 90 : 40}
        scale={[34, 18, 28]}
        position={[0, 12, -8]}
        size={2.0}
        speed={0.35}
        color="#ff2e93"
      />
    </group>
  );
}

export default function HeroCityScene({ scrollProgress = 0, quality = 'high' }) {
  return (
    <SceneErrorBoundary>
      <Canvas
        dpr={quality === 'high' ? [1, 1.8] : [1, 1.1]}
        camera={{ position: [0, 9.5, 21], fov: 48, near: 0.1, far: 160 }}
        gl={{ antialias: quality === 'high', powerPreference: 'high-performance' }}
        style={{ width: '100%', height: '100%' }}
      >
        <color attach="background" args={['#040711']} />
        <CityWorld scrollProgress={scrollProgress} quality={quality} />
      </Canvas>
    </SceneErrorBoundary>
  );
}
