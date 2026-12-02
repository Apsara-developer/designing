import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, OrbitControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { CITY_BUILDINGS, CITY_ZONES } from '../../data/cityData';
import SceneErrorBoundary from './SceneErrorBoundary';

function CameraController({ selectedBuilding, activeZone, resetTrigger }) {
  const { camera } = useThree();
  const controlsRef = useRef();

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;

    let targetPos = [0, 22, 32];
    let lookAt = [0, 3, -2];

    if (selectedBuilding) {
      const [bx, , bz] = selectedBuilding.position;
      const [ox, oy, oz] = selectedBuilding.cameraOffset;
      targetPos = [bx + ox, oy + 2, bz + oz];
      lookAt = [bx, 3.8, bz];
    } else if (activeZone && activeZone !== 'all') {
      const z = CITY_ZONES.find((item) => item.id === activeZone);
      if (z) {
        targetPos = z.cameraPos;
        lookAt = z.cameraTarget;
      }
    }

    gsap.to(camera.position, {
      x: targetPos[0],
      y: targetPos[1],
      z: targetPos[2],
      duration: 1.25,
      ease: 'power3.inOut',
    });

    gsap.to(controls.target, {
      x: lookAt[0],
      y: lookAt[1],
      z: lookAt[2],
      duration: 1.25,
      ease: 'power3.inOut',
      onUpdate: () => controls.update(),
    });
  }, [selectedBuilding, activeZone, resetTrigger, camera]);

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.07}
      maxPolarAngle={Math.PI / 2.12}
      minDistance={7}
      maxDistance={52}
    />
  );
}

function BuildingHotspot({ building, isSelected, onSelect }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Html
      position={[0, building.id === 'aether-spire' ? 14.5 : building.id === 'synapse-core' ? 12.2 : 8.2, 0]}
      center
      distanceFactor={26}
      zIndexRange={[10, 0]}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onSelect(building);
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.4rem',
          padding: isSelected || hovered ? '0.35rem 0.72rem' : '0.28rem 0.55rem',
          borderRadius: 999,
          border: `1px solid ${building.color}`,
          background: isSelected ? building.color : 'rgba(4, 10, 26, 0.85)',
          color: isSelected ? '#040711' : '#ffffff',
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '0.68rem',
          fontWeight: 600,
          letterSpacing: '0.06em',
          cursor: 'pointer',
          whiteSpace: 'nowrap',
          boxShadow: `0 0 18px ${building.color}88`,
          transform: hovered ? 'scale(1.08)' : 'scale(1)',
          transition: 'all 0.2s ease',
        }}
      >
        <span
          style={{
            width: 7,
            height: 7,
            borderRadius: '50%',
            background: isSelected ? '#040711' : building.color,
          }}
        />
        <span>{building.name}</span>
      </button>
    </Html>
  );
}

function InteractiveBuilding({ building, isSelected, dimmed, onSelect }) {
  const [hovered, setHovered] = useState(false);
  const spinRef = useRef();
  const rotor1Ref = useRef();
  const rotor2Ref = useRef();

  useFrame((_, delta) => {
    if (spinRef.current) spinRef.current.rotation.y += delta * 0.65;
    if (rotor1Ref.current) rotor1Ref.current.rotation.y += delta * 2.2;
    if (rotor2Ref.current) rotor2Ref.current.rotation.y -= delta * 1.9;
  });

  const emissiveBoost = isSelected ? 1.5 : hovered ? 1.15 : dimmed ? 0.25 : 0.7;

  const renderArchitecture = () => {
    switch (building.id) {
      case 'aether-spire':
        return (
          <group>
            <mesh position={[0, 6.2, 0]}>
              <cylinderGeometry args={[0.9, 2.2, 12.4, 8]} />
              <meshStandardMaterial
                color="#0c1938"
                emissive={building.color}
                emissiveIntensity={emissiveBoost * 0.5}
                metalness={0.88}
                roughness={0.18}
              />
            </mesh>
            {[3, 6, 9, 11.5].map((y, idx) => (
              <mesh key={idx} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[2.1 - idx * 0.28, 0.09, 8, 28]} />
                <meshBasicMaterial color={building.color} />
              </mesh>
            ))}
            <mesh position={[0, 13.4, 0]}>
              <coneGeometry args={[0.3, 2.6, 8]} />
              <meshBasicMaterial color="#00f0ff" />
            </mesh>
          </group>
        );
      case 'stratosphere-nexus':
        return (
          <group>
            {[0, 1, 2, 3].map((tier) => (
              <mesh key={tier} position={[tier * 0.2 - 0.3, 1.4 + tier * 2.1, 0]}>
                <boxGeometry args={[3.4 - tier * 0.45, 1.9, 3.0 - tier * 0.35]} />
                <meshStandardMaterial
                  color="#0e1c3f"
                  emissive={building.color}
                  emissiveIntensity={emissiveBoost * 0.45}
                  metalness={0.82}
                  roughness={0.24}
                />
              </mesh>
            ))}
            {/* Green Sky Terrace */}
            <mesh position={[0.3, 6.9, 0]}>
              <boxGeometry args={[2.1, 0.25, 2.0]} />
              <meshStandardMaterial color="#00ffa3" emissive="#00ffa3" emissiveIntensity={0.6} />
            </mesh>
          </group>
        );
      case 'helios-arcology':
        return (
          <group>
            <mesh position={[0, 3.6, 0]}>
              <boxGeometry args={[4.2, 7.2, 3.2]} />
              <meshStandardMaterial
                color="#0a252a"
                emissive="#00ffa3"
                emissiveIntensity={emissiveBoost * 0.42}
                metalness={0.85}
                roughness={0.18}
              />
            </mesh>
            {/* Slanted Photovoltaic Solar Roof */}
            <mesh position={[0, 7.6, 0]} rotation={[0.32, 0, 0]}>
              <boxGeometry args={[4.6, 0.22, 3.8]} />
              <meshStandardMaterial
                color="#0f3f66"
                emissive="#00f0ff"
                emissiveIntensity={emissiveBoost * 0.9}
                metalness={0.95}
                roughness={0.1}
              />
            </mesh>
            {/* Rooftop Garden Canopy */}
            <mesh position={[-1.1, 7.8, 0.9]}>
              <icosahedronGeometry args={[0.7, 1]} />
              <meshStandardMaterial color="#00ffa3" emissive="#00ffa3" emissiveIntensity={0.8} />
            </mesh>
          </group>
        );
      case 'aerovortex-array':
        return (
          <group>
            <mesh position={[0, 0.4, 0]}>
              <cylinderGeometry args={[3.4, 3.8, 0.8, 12]} />
              <meshStandardMaterial color="#0b1f2e" metalness={0.8} roughness={0.3} />
            </mesh>
            {/* Twin Vertical Axis MagLev Wind Turbines */}
            {[-1.5, 1.5].map((xPos, idx) => (
              <group key={idx} position={[xPos, 0.8, 0]}>
                <mesh position={[0, 3.2, 0]}>
                  <cylinderGeometry args={[0.12, 0.2, 6.4, 8]} />
                  <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.15} />
                </mesh>
                <group ref={idx === 0 ? rotor1Ref : rotor2Ref} position={[0, 4.4, 0]}>
                  {[0, 2.094, 4.188].map((a, i) => (
                    <mesh key={i} rotation={[0, a, 0]} position={[Math.cos(a) * 0.8, 0, Math.sin(a) * 0.8]}>
                      <boxGeometry args={[0.12, 3.2, 0.55]} />
                      <meshStandardMaterial
                        color="#e2e8f0"
                        emissive="#00f0ff"
                        emissiveIntensity={emissiveBoost * 0.8}
                      />
                    </mesh>
                  ))}
                </group>
              </group>
            ))}
          </group>
        );
      case 'skyport-terminal':
        return (
          <group>
            <mesh position={[0, 1.6, 0]}>
              <cylinderGeometry args={[3.4, 2.6, 3.2, 8]} />
              <meshStandardMaterial
                color="#0d1b38"
                emissive={building.color}
                emissiveIntensity={emissiveBoost * 0.45}
                metalness={0.86}
                roughness={0.2}
              />
            </mesh>
            {/* Glowing VTOL Landing Pad */}
            <mesh position={[0, 3.35, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[1.6, 2.8, 32]} />
              <meshBasicMaterial color="#00f0ff" side={THREE.DoubleSide} />
            </mesh>
            <mesh ref={spinRef} position={[0, 4.8, 0]}>
              <octahedronGeometry args={[0.7, 0]} />
              <meshStandardMaterial color="#38bdf8" emissive="#00f0ff" emissiveIntensity={1.4} />
            </mesh>
          </group>
        );
      case 'maglev-central':
        return (
          <group>
            <mesh position={[0, 1.8, 0]}>
              <boxGeometry args={[5.4, 1.4, 2.4]} />
              <meshStandardMaterial
                color="#171238"
                emissive={building.color}
                emissiveIntensity={emissiveBoost * 0.65}
                metalness={0.85}
                roughness={0.2}
              />
            </mesh>
            <mesh position={[0, 2.7, 0]}>
              <boxGeometry args={[4.8, 0.22, 2.8]} />
              <meshBasicMaterial color="#8a2be2" />
            </mesh>
            {[-2.1, 2.1].map((px, idx) => (
              <mesh key={idx} position={[px, 0.9, 0]}>
                <cylinderGeometry args={[0.35, 0.45, 1.8, 8]} />
                <meshStandardMaterial color="#1e293b" metalness={0.8} />
              </mesh>
            ))}
          </group>
        );
      case 'synapse-core':
        return (
          <group>
            <mesh position={[0, 4.2, 0]}>
              <cylinderGeometry args={[1.6, 2.8, 8.4, 6]} />
              <meshStandardMaterial
                color="#140b2e"
                emissive="#9d4edd"
                emissiveIntensity={emissiveBoost * 0.65}
                metalness={0.9}
                roughness={0.14}
              />
            </mesh>
            {/* Floating Quantum Neural Rings */}
            <group ref={spinRef} position={[0, 9.6, 0]}>
              <mesh rotation={[0.5, 0, 0]}>
                <torusGeometry args={[2.1, 0.08, 8, 36]} />
                <meshBasicMaterial color="#00f0ff" />
              </mesh>
              <mesh rotation={[-0.6, 0.8, 0]}>
                <torusGeometry args={[1.55, 0.08, 8, 36]} />
                <meshBasicMaterial color="#ff2e93" />
              </mesh>
              <mesh>
                <icosahedronGeometry args={[0.85, 0]} />
                <meshStandardMaterial color="#ffffff" emissive="#9d4edd" emissiveIntensity={1.6} />
              </mesh>
            </group>
          </group>
        );
      case 'holoforge-labs':
        return (
          <group>
            <mesh position={[0, 0.4, 0]}>
              <cylinderGeometry args={[3.1, 3.4, 0.8, 16]} />
              <meshStandardMaterial color="#121830" metalness={0.85} />
            </mesh>
            <mesh position={[0, 0.8, 0]}>
              <sphereGeometry args={[2.7, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
              <meshStandardMaterial
                color="#1e1035"
                emissive="#ff2e93"
                emissiveIntensity={emissiveBoost * 0.55}
                wireframe
              />
            </mesh>
            <mesh ref={spinRef} position={[0, 2.2, 0]}>
              <torusKnotGeometry args={[0.7, 0.18, 48, 8]} />
              <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={1.2} />
            </mesh>
          </group>
        );
      case 'biodome-commons':
      default:
        return (
          <group>
            {[
              [-1.4, 1.5, -0.8, 1.6],
              [1.2, 1.9, -0.6, 1.8],
              [0, 1.3, 1.3, 1.5],
            ].map(([x, h, z, r], i) => (
              <group key={i} position={[x, 0, z]}>
                <mesh position={[0, h / 2, 0]}>
                  <cylinderGeometry args={[r * 0.85, r, h, 10]} />
                  <meshStandardMaterial
                    color="#1a1230"
                    emissive={building.color}
                    emissiveIntensity={emissiveBoost * 0.5}
                    metalness={0.75}
                    roughness={0.25}
                  />
                </mesh>
                <mesh position={[0, h + 0.12, 0]}>
                  <sphereGeometry args={[r * 0.85, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
                  <meshStandardMaterial color="#00ffa3" emissive="#00ffa3" emissiveIntensity={0.65} />
                </mesh>
              </group>
            ))}
          </group>
        );
    }
  };

  return (
    <group
      position={building.position}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(building);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
    >
      {/* Selection Energy Ring */}
      {(isSelected || hovered) && (
        <mesh position={[0, 0.12, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[3.6, 4.15, 36]} />
          <meshBasicMaterial
            color={building.color}
            transparent
            opacity={isSelected ? 0.95 : 0.55}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}
      {renderArchitecture()}
      <BuildingHotspot building={building} isSelected={isSelected} onSelect={onSelect} />
    </group>
  );
}

function CityTransitTraffic({ quality }) {
  const train1Ref = useRef();
  const train2Ref = useRef();
  const taxiGroupRef = useRef();

  const taxis = useMemo(() => {
    const count = quality === 'high' ? 12 : 6;
    return Array.from({ length: count }, (_, i) => ({
      rx: 7 + (i % 3) * 4.5,
      rz: 6 + (i % 4) * 3,
      y: 5.5 + (i % 4) * 1.8,
      speed: (i % 2 === 0 ? 1 : -1) * (0.35 + (i % 3) * 0.12),
      phase: (i / count) * Math.PI * 2,
      color: i % 2 === 0 ? '#00f0ff' : '#ff2e93',
    }));
  }, [quality]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (train1Ref.current) {
      const a1 = t * 0.5;
      train1Ref.current.position.set(Math.cos(a1) * 15.5, 2.35, Math.sin(a1) * 12.5);
      train1Ref.current.rotation.y = -a1;
    }
    if (train2Ref.current) {
      const a2 = t * 0.5 + Math.PI;
      train2Ref.current.position.set(Math.cos(a2) * 15.5, 2.35, Math.sin(a2) * 12.5);
      train2Ref.current.rotation.y = -a2;
    }
    if (taxiGroupRef.current) {
      taxiGroupRef.current.children.forEach((child, idx) => {
        const tx = taxis[idx];
        const angle = tx.phase + t * tx.speed;
        child.position.set(Math.cos(angle) * tx.rx, tx.y + Math.sin(t * 2 + idx) * 0.3, Math.sin(angle) * tx.rz);
        child.rotation.y = -(angle + (tx.speed > 0 ? Math.PI / 2 : -Math.PI / 2));
      });
    }
  });

  return (
    <group>
      {/* Elevated MagLev Ring */}
      <mesh position={[0, 2.05, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1.24, 1, 1]}>
        <torusGeometry args={[12.5, 0.14, 8, 72]} />
        <meshBasicMaterial color="#38bdf8" />
      </mesh>
      <mesh ref={train1Ref}>
        <boxGeometry args={[0.9, 0.45, 2.9]} />
        <meshStandardMaterial color="#fff" emissive="#00f0ff" emissiveIntensity={1.6} />
      </mesh>
      <mesh ref={train2Ref}>
        <boxGeometry args={[0.9, 0.45, 2.9]} />
        <meshStandardMaterial color="#fff" emissive="#9d4edd" emissiveIntensity={1.6} />
      </mesh>

      {/* Aerial Taxis */}
      <group ref={taxiGroupRef}>
        {taxis.map((tx, idx) => (
          <mesh key={idx}>
            <boxGeometry args={[0.85, 0.22, 0.42]} />
            <meshStandardMaterial color="#0f172a" emissive={tx.color} emissiveIntensity={1.5} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function SmartCityScene({
  activeZone,
  selectedBuilding,
  onSelectBuilding,
  resetTrigger,
  quality = 'high',
}) {
  return (
    <SceneErrorBoundary>
      <Canvas
        dpr={quality === 'high' ? [1, 1.75] : [1, 1.1]}
        camera={{ position: [0, 22, 32], fov: 46, near: 0.1, far: 180 }}
        gl={{ antialias: quality === 'high' }}
        onPointerMissed={() => onSelectBuilding(null)}
        style={{ width: '100%', height: '100%' }}
      >
        <color attach="background" args={['#040711']} />
        <fogExp2 attach="fog" args={['#040817', 0.014]} />

        <ambientLight intensity={0.55} color="#4c6ef5" />
        <directionalLight position={[18, 30, 14]} intensity={1.2} color="#93c5fd" />
        <pointLight position={[0, 15, -12]} intensity={42} distance={38} color="#9d4edd" />
        <pointLight position={[-14, 12, 6]} intensity={32} distance={32} color="#00f0ff" />
        <pointLight position={[14, 12, 6]} intensity={32} distance={32} color="#00ffa3" />

        {/* City Base Grid */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
          <planeGeometry args={[120, 120]} />
          <meshStandardMaterial color="#040814" metalness={0.85} roughness={0.3} />
        </mesh>
        <gridHelper args={[72, 36, '#00f0ff', '#0f2247']} position={[0, 0.02, 0]} />

        {/* Glowing Boulevard Arteries */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
          <planeGeometry args={[2.0, 56]} />
          <meshBasicMaterial color="#00f0ff" transparent opacity={0.22} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
          <planeGeometry args={[56, 2.0]} />
          <meshBasicMaterial color="#9d4edd" transparent opacity={0.22} />
        </mesh>

        {/* Interactive Buildings */}
        {CITY_BUILDINGS.map((building) => (
          <InteractiveBuilding
            key={building.id}
            building={building}
            isSelected={selectedBuilding?.id === building.id}
            dimmed={activeZone !== 'all' && building.zoneId !== activeZone}
            onSelect={onSelectBuilding}
          />
        ))}

        {/* Transit Loops & Flying Taxis */}
        <CityTransitTraffic quality={quality} />

        <Sparkles
          count={quality === 'high' ? 140 : 60}
          scale={[42, 18, 42]}
          position={[0, 9, 0]}
          size={2.2}
          speed={0.4}
          color="#00f0ff"
        />

        <CameraController
          selectedBuilding={selectedBuilding}
          activeZone={activeZone}
          resetTrigger={resetTrigger}
        />
      </Canvas>
    </SceneErrorBoundary>
  );
}
