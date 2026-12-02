import React, { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Html, OrbitControls, Sparkles, Stars } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import SceneErrorBoundary from './SceneErrorBoundary';

function MuseumCameraRig({ entered, activeGalleryId, selectedExhibit }) {
  const { camera } = useThree();
  const controlsRef = useRef();

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;

    if (!entered) {
      gsap.to(camera.position, { x: 0, y: 3.4, z: 14, duration: 1.2, ease: 'power3.inOut' });
      gsap.to(controls.target, {
        x: 0,
        y: 3.2,
        z: 0,
        duration: 1.2,
        ease: 'power3.inOut',
        onUpdate: () => controls.update(),
      });
      return;
    }

    if (selectedExhibit) {
      const [ex, ey, ez] = selectedExhibit.position;
      gsap.to(camera.position, {
        x: ex * 0.72,
        y: Math.max(2.6, ey + 1.8),
        z: ez + 6.4,
        duration: 1.1,
        ease: 'power3.inOut',
      });
      gsap.to(controls.target, {
        x: ex,
        y: ey + 0.6,
        z: ez,
        duration: 1.1,
        ease: 'power3.inOut',
        onUpdate: () => controls.update(),
      });
    } else {
      gsap.to(camera.position, { x: 0, y: 4.5, z: 11.5, duration: 1.2, ease: 'power3.inOut' });
      gsap.to(controls.target, {
        x: 0,
        y: 1.8,
        z: -3,
        duration: 1.2,
        ease: 'power3.inOut',
        onUpdate: () => controls.update(),
      });
    }
  }, [entered, activeGalleryId, selectedExhibit, camera]);

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.07}
      maxPolarAngle={Math.PI / 2.05}
      minDistance={4}
      maxDistance={24}
    />
  );
}

// Monumental Futuristic Museum Entrance
function MuseumEntrance({ onEnter }) {
  const emblemRef = useRef();
  const ringRef = useRef();

  useFrame((_, delta) => {
    if (emblemRef.current) emblemRef.current.rotation.y += delta * 0.55;
    if (ringRef.current) ringRef.current.rotation.z -= delta * 0.35;
  });

  return (
    <group>
      {/* Reflective Atrium Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#040814" metalness={0.9} roughness={0.18} />
      </mesh>
      <gridHelper args={[40, 24, '#00f0ff', '#161b3d']} position={[0, 0.02, 0]} />

      {/* Stepped Portal Base */}
      <mesh position={[0, 0.25, 0]}>
        <boxGeometry args={[12, 0.5, 6]} />
        <meshStandardMaterial color="#0b1533" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* Architectural Portal Pillars & Archway */}
      {[-4.2, 4.2].map((x, idx) => (
        <group key={idx} position={[x, 3.8, 0]}>
          <mesh>
            <boxGeometry args={[0.9, 7.2, 1.4]} />
            <meshStandardMaterial
              color="#0d1838"
              emissive="#2979ff"
              emissiveIntensity={0.45}
              metalness={0.88}
              roughness={0.2}
            />
          </mesh>
          <mesh position={[x > 0 ? -0.48 : 0.48, 0, 0.72]}>
            <boxGeometry args={[0.08, 7.0, 0.08]} />
            <meshBasicMaterial color="#00f0ff" />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 7.6, 0]}>
        <boxGeometry args={[10.2, 0.9, 1.5]} />
        <meshStandardMaterial
          color="#0d1838"
          emissive="#9d4edd"
          emissiveIntensity={0.55}
          metalness={0.9}
          roughness={0.18}
        />
      </mesh>

      {/* Glowing NovaCraft Emblem Inside Portal */}
      <Float speed={2} floatIntensity={0.35}>
        <group position={[0, 3.8, 0]}>
          <mesh ref={ringRef}>
            <torusGeometry args={[2.2, 0.07, 10, 48]} />
            <meshBasicMaterial color="#00f0ff" />
          </mesh>
          <mesh ref={emblemRef}>
            <octahedronGeometry args={[1.05, 0]} />
            <meshStandardMaterial
              color="#0f172a"
              emissive="#ff2e93"
              emissiveIntensity={1.2}
              metalness={0.9}
              roughness={0.1}
              wireframe
            />
          </mesh>
          <mesh>
            <icosahedronGeometry args={[0.55, 0]} />
            <meshBasicMaterial color="#00f0ff" />
          </mesh>
        </group>
      </Float>

      {/* Clickable 3D Portal Trigger */}
      <Html position={[0, 1.5, 0.8]} center>
        <button
          type="button"
          onClick={onEnter}
          className="btn-cyber btn-cyber-primary"
          style={{ fontSize: '0.78rem', padding: '0.85rem 1.8rem' }}
        >
          ENTER FUTURE MUSEUM →
        </button>
      </Html>
    </group>
  );
}

// Individual Procedural 3D Exhibit Geometries
function ExhibitArtwork({ type, color }) {
  const animRef = useRef();
  const secondaryRef = useRef();

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime;
    if (animRef.current) {
      if (type === 'robot-arm') {
        animRef.current.rotation.y = Math.sin(t * 0.9) * 0.7;
      } else {
        animRef.current.rotation.y += delta * 0.55;
      }
    }
    if (secondaryRef.current) {
      if (type === 'robot-arm') {
        secondaryRef.current.rotation.z = Math.sin(t * 1.3) * 0.4 - 0.35;
      } else {
        secondaryRef.current.rotation.x += delta * 0.45;
        secondaryRef.current.rotation.z += delta * 0.3;
      }
    }
  });

  switch (type) {
    case 'solar-system':
      return (
        <group ref={animRef}>
          <mesh>
            <sphereGeometry args={[0.55, 24, 24]} />
            <meshStandardMaterial color="#fff" emissive="#ffb703" emissiveIntensity={1.8} />
          </mesh>
          {[1.1, 1.65, 2.25].map((r, i) => (
            <group key={i} rotation={[0.22 * i, i * 1.1, 0]}>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[r, 0.025, 8, 42]} />
                <meshBasicMaterial color={color} transparent opacity={0.55} />
              </mesh>
              <mesh position={[r, 0, 0]}>
                <sphereGeometry args={[0.14 + i * 0.04, 16, 16]} />
                <meshStandardMaterial
                  color="#fff"
                  emissive={i === 1 ? '#00ffa3' : i === 2 ? '#ff2e93' : '#00f0ff'}
                  emissiveIntensity={1.2}
                />
              </mesh>
            </group>
          ))}
        </group>
      );

    case 'space-station':
      return (
        <group ref={animRef} rotation={[0.28, 0, 0.12]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.45, 0.16, 10, 36]} />
            <meshStandardMaterial color="#cbd5e1" emissive={color} emissiveIntensity={0.6} metalness={0.9} />
          </mesh>
          <mesh>
            <cylinderGeometry args={[0.24, 0.24, 2.8, 12]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.2} />
          </mesh>
          {[-1.2, 1.2].map((y, i) => (
            <mesh key={i} position={[0, y, 0]}>
              <boxGeometry args={[2.6, 0.05, 0.65]} />
              <meshStandardMaterial color="#0f3f66" emissive="#00f0ff" emissiveIntensity={0.7} />
            </mesh>
          ))}
        </group>
      );

    case 'spacecraft':
      return (
        <Float speed={2.2} floatIntensity={0.3}>
          <group ref={animRef} rotation={[0.15, -0.4, 0]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <coneGeometry args={[0.48, 2.6, 8]} />
              <meshStandardMaterial color="#e2e8f0" emissive={color} emissiveIntensity={0.55} metalness={0.9} />
            </mesh>
            <mesh position={[0, 0, 0.4]}>
              <boxGeometry args={[2.4, 0.08, 0.8]} />
              <meshStandardMaterial color="#1e293b" emissive="#00f0ff" emissiveIntensity={0.7} />
            </mesh>
            <mesh position={[0, 0, 1.35]}>
              <sphereGeometry args={[0.24, 12, 12]} />
              <meshBasicMaterial color="#00f0ff" />
            </mesh>
          </group>
        </Float>
      );

    case 'humanoid':
      return (
        <group ref={animRef} position={[0, 0.3, 0]}>
          {/* Legs */}
          {[-0.28, 0.28].map((lx, i) => (
            <mesh key={i} position={[lx, 0.85, 0]}>
              <cylinderGeometry args={[0.12, 0.1, 1.5, 8]} />
              <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.2} />
            </mesh>
          ))}
          {/* Torso + Glowing Neural Core */}
          <mesh position={[0, 2.05, 0]}>
            <boxGeometry args={[0.85, 1.05, 0.46]} />
            <meshStandardMaterial color="#1e293b" emissive={color} emissiveIntensity={0.45} metalness={0.9} />
          </mesh>
          <mesh position={[0, 2.15, 0.25]}>
            <sphereGeometry args={[0.16, 16, 16]} />
            <meshBasicMaterial color="#00f0ff" />
          </mesh>
          {/* Arms */}
          {[-0.6, 0.6].map((ax, i) => (
            <mesh key={i} position={[ax, 1.95, 0]} rotation={[0, 0, ax > 0 ? -0.18 : 0.18]}>
              <cylinderGeometry args={[0.09, 0.08, 1.1, 8]} />
              <meshStandardMaterial color="#cbd5e1" metalness={0.85} />
            </mesh>
          ))}
          {/* Head & Glowing Visor */}
          <mesh position={[0, 2.88, 0]}>
            <sphereGeometry args={[0.28, 16, 16]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.1} />
          </mesh>
          <mesh position={[0, 2.9, 0.22]}>
            <boxGeometry args={[0.38, 0.1, 0.12]} />
            <meshBasicMaterial color="#00f0ff" />
          </mesh>
        </group>
      );

    case 'robot-arm':
      return (
        <group ref={animRef} position={[0, 0.3, 0]}>
          <mesh position={[0, 0.3, 0]}>
            <cylinderGeometry args={[0.65, 0.8, 0.6, 16]} />
            <meshStandardMaterial color="#1e293b" metalness={0.9} />
          </mesh>
          <mesh position={[0, 1.2, 0]} rotation={[0, 0, 0.25]}>
            <boxGeometry args={[0.26, 1.5, 0.26]} />
            <meshStandardMaterial color="#e2e8f0" emissive={color} emissiveIntensity={0.5} metalness={0.85} />
          </mesh>
          <group ref={secondaryRef} position={[-0.25, 1.85, 0]}>
            <mesh position={[0.45, 0.45, 0]} rotation={[0, 0, -0.75]}>
              <boxGeometry args={[0.2, 1.4, 0.2]} />
              <meshStandardMaterial color="#00ffa3" emissive="#00ffa3" emissiveIntensity={0.65} />
            </mesh>
          </group>
        </group>
      );

    case 'ai-drone':
      return (
        <Float speed={2.5} floatIntensity={0.45}>
          <group ref={animRef}>
            <mesh>
              <sphereGeometry args={[0.55, 18, 18]} />
              <meshStandardMaterial color="#0f172a" emissive={color} emissiveIntensity={0.85} metalness={0.9} />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[1.05, 0.08, 8, 32]} />
              <meshBasicMaterial color="#00f0ff" />
            </mesh>
            <mesh position={[0, 0, 0.52]}>
              <sphereGeometry args={[0.16, 12, 12]} />
              <meshBasicMaterial color="#ff2e93" />
            </mesh>
          </group>
        </Float>
      );

    case 'dino-trex':
      return (
        <group ref={animRef} position={[0, 0.35, 0]}>
          {/* Stylized Volumetric Holographic T-Rex */}
          <mesh position={[0, 1.4, 0]} rotation={[0.22, 0, 0]}>
            <boxGeometry args={[0.9, 0.85, 1.8]} />
            <meshStandardMaterial
              color="#042f2e"
              emissive={color}
              emissiveIntensity={0.95}
              wireframe
            />
          </mesh>
          {/* Tail */}
          <mesh position={[0, 1.35, -1.5]} rotation={[-0.18, 0, 0]}>
            <coneGeometry args={[0.38, 2.0, 6]} />
            <meshStandardMaterial color="#042f2e" emissive={color} emissiveIntensity={0.8} wireframe />
          </mesh>
          {/* Neck & Skull */}
          <mesh position={[0, 2.2, 0.95]} rotation={[-0.3, 0, 0]}>
            <boxGeometry args={[0.55, 0.7, 0.85]} />
            <meshStandardMaterial color="#042f2e" emissive={color} emissiveIntensity={1.1} wireframe />
          </mesh>
          <mesh position={[0, 2.35, 1.55]}>
            <boxGeometry args={[0.58, 0.45, 0.95]} />
            <meshStandardMaterial color="#00ffa3" emissive="#00ffa3" emissiveIntensity={1.1} />
          </mesh>
          {/* Legs */}
          {[-0.36, 0.36].map((lx, i) => (
            <mesh key={i} position={[lx, 0.65, -0.1]}>
              <boxGeometry args={[0.26, 1.3, 0.32]} />
              <meshStandardMaterial color="#042f2e" emissive={color} emissiveIntensity={0.85} />
            </mesh>
          ))}
        </group>
      );

    case 'dino-plate':
      return (
        <group ref={animRef} position={[0, 0.35, 0]}>
          <mesh position={[0, 1.1, 0]}>
            <boxGeometry args={[0.9, 0.75, 2.0]} />
            <meshStandardMaterial color="#271a04" emissive={color} emissiveIntensity={0.8} />
          </mesh>
          {[-0.65, -0.2, 0.25, 0.7].map((z, i) => (
            <mesh key={i} position={[0, 1.75, z]} rotation={[0.1, 0, 0]}>
              <coneGeometry args={[0.32, 0.75, 4]} />
              <meshStandardMaterial color="#ffb703" emissive="#ffb703" emissiveIntensity={1.1} />
            </mesh>
          ))}
          {[-0.35, 0.35].map((x) =>
            [-0.6, 0.6].map((z, j) => (
              <mesh key={`${x}-${j}`} position={[x, 0.45, z]}>
                <cylinderGeometry args={[0.12, 0.14, 0.9, 6]} />
                <meshStandardMaterial color="#94a3b8" />
              </mesh>
            ))
          )}
        </group>
      );

    case 'ancient-dna':
    case 'dna-helix':
      return (
        <group ref={animRef}>
          {Array.from({ length: 12 }, (_, i) => {
            const angle = i * 0.55;
            const y = (i - 5.5) * 0.24;
            return (
              <group key={i} position={[0, y, 0]} rotation={[0, angle, 0]}>
                <mesh position={[0.55, 0, 0]}>
                  <sphereGeometry args={[0.11, 10, 10]} />
                  <meshBasicMaterial color={color} />
                </mesh>
                <mesh position={[-0.55, 0, 0]}>
                  <sphereGeometry args={[0.11, 10, 10]} />
                  <meshBasicMaterial color="#ff2e93" />
                </mesh>
                <mesh rotation={[0, 0, Math.PI / 2]}>
                  <cylinderGeometry args={[0.025, 0.025, 1.1, 6]} />
                  <meshBasicMaterial color="#ffffff" transparent opacity={0.45} />
                </mesh>
              </group>
            );
          })}
        </group>
      );

    case 'neural-device':
      return (
        <Float speed={2} floatIntensity={0.3}>
          <group ref={animRef}>
            <mesh rotation={[0.3, 0, 0]}>
              <torusGeometry args={[0.95, 0.12, 12, 42]} />
              <meshStandardMaterial color="#e2e8f0" emissive={color} emissiveIntensity={1.1} metalness={0.9} />
            </mesh>
            <mesh ref={secondaryRef}>
              <icosahedronGeometry args={[0.45, 1]} />
              <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={1.2} wireframe />
            </mesh>
          </group>
        </Float>
      );

    case 'matter-cube':
      return (
        <group ref={animRef}>
          <mesh>
            <boxGeometry args={[1.25, 1.25, 1.25]} />
            <meshStandardMaterial color="#1a0b2e" emissive={color} emissiveIntensity={0.9} wireframe />
          </mesh>
          <mesh ref={secondaryRef}>
            <boxGeometry args={[0.68, 0.68, 0.68]} />
            <meshStandardMaterial color="#ff2e93" emissive="#ff2e93" emissiveIntensity={1.4} />
          </mesh>
        </group>
      );

    case 'grav-core':
    case 'ascension-sphere':
      return (
        <group ref={animRef}>
          <mesh>
            <icosahedronGeometry args={[0.85, 1]} />
            <meshStandardMaterial color="#fff" emissive={color} emissiveIntensity={1.2} wireframe />
          </mesh>
          <mesh ref={secondaryRef}>
            <torusGeometry args={[1.28, 0.06, 8, 36]} />
            <meshBasicMaterial color="#00f0ff" />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.35, 16, 16]} />
            <meshBasicMaterial color="#ff2e93" />
          </mesh>
        </group>
      );

    case 'cyber-human':
    default:
      return (
        <group ref={animRef} position={[0, 0.4, 0]}>
          <mesh position={[0, 0.85, 0]}>
            <cylinderGeometry args={[0.45, 0.65, 1.1, 12]} />
            <meshStandardMaterial color="#1e1035" emissive={color} emissiveIntensity={0.6} metalness={0.9} />
          </mesh>
          <mesh position={[0, 1.8, 0]}>
            <sphereGeometry args={[0.42, 18, 18]} />
            <meshStandardMaterial color="#cbd5e1" emissive="#00f0ff" emissiveIntensity={0.45} metalness={0.9} />
          </mesh>
          <mesh position={[0, 2.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.72, 0.04, 8, 32]} />
            <meshBasicMaterial color="#ff2e93" />
          </mesh>
        </group>
      );
  }
}

function ExhibitPedestal({ exhibit, isSelected, onSelect }) {
  const [hovered, setHovered] = useState(false);
  const [px, py, pz] = exhibit.position;

  return (
    <group
      position={[px, 0, pz]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(exhibit);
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
      {/* Glowing Pedestal */}
      <mesh position={[0, 0.25, 0]}>
        <cylinderGeometry args={[1.6, 1.9, 0.5, 24]} />
        <meshStandardMaterial
          color="#0b1530"
          emissive={exhibit.color}
          emissiveIntensity={isSelected ? 0.9 : hovered ? 0.6 : 0.25}
          metalness={0.88}
          roughness={0.2}
        />
      </mesh>
      <mesh position={[0, 0.52, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.35, 1.56, 32]} />
        <meshBasicMaterial color={exhibit.color} side={THREE.DoubleSide} />
      </mesh>

      {/* Exhibit 3D Model */}
      <group position={[0, py > 0 ? py : 0.55, 0]}>
        <ExhibitArtwork type={exhibit.exhibitType} color={exhibit.color} />
      </group>

      {/* Floating Interactive Tag */}
      <Html position={[0, py > 0 ? py + 2.1 : 3.9, 0]} center distanceFactor={16}>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(exhibit);
          }}
          style={{
            padding: '0.32rem 0.72rem',
            borderRadius: 999,
            border: `1px solid ${exhibit.color}`,
            background: isSelected ? exhibit.color : 'rgba(5, 10, 26, 0.88)',
            color: isSelected ? '#040711' : '#ffffff',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '0.68rem',
            fontWeight: 600,
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            boxShadow: `0 0 18px ${exhibit.color}77`,
          }}
        >
          {exhibit.name}
        </button>
      </Html>
    </group>
  );
}

export default function FutureMuseumScene({
  entered,
  onEnter,
  activeGallery,
  selectedExhibit,
  onSelectExhibit,
  quality = 'high',
}) {
  return (
    <SceneErrorBoundary>
      <Canvas
        dpr={quality === 'high' ? [1, 1.75] : [1, 1.1]}
        camera={{ position: [0, 3.4, 14], fov: 48, near: 0.1, far: 160 }}
        gl={{ antialias: quality === 'high' }}
        onPointerMissed={() => onSelectExhibit(null)}
        style={{ width: '100%', height: '100%' }}
      >
        <color attach="background" args={[entered ? activeGallery.ambientBg : '#040711']} />
        <fogExp2 attach="fog" args={[entered ? activeGallery.ambientBg : '#040711', 0.024]} />

        <ambientLight intensity={0.65} color="#7c8db5" />
        <directionalLight position={[10, 18, 10]} intensity={1.15} color="#ffffff" />
        <pointLight
          position={[0, 8, -2]}
          intensity={36}
          distance={30}
          color={entered ? activeGallery.color : '#00f0ff'}
        />
        <pointLight
          position={[-8, 5, 4]}
          intensity={22}
          distance={24}
          color={entered ? activeGallery.secondaryColor : '#9d4edd'}
        />

        {!entered ? (
          <MuseumEntrance onEnter={onEnter} />
        ) : (
          <group>
            {/* Gallery Floor & Glowing Ring */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -2]}>
              <planeGeometry args={[60, 60]} />
              <meshStandardMaterial color="#050918" metalness={0.88} roughness={0.2} />
            </mesh>
            <gridHelper
              args={[42, 28, activeGallery.color, '#121d40']}
              position={[0, 0.02, -2]}
            />

            {/* Back Architectural Archway */}
            <mesh position={[0, 4.5, -10.5]}>
              <torusGeometry args={[7.5, 0.18, 10, 48, Math.PI]} />
              <meshBasicMaterial color={activeGallery.color} />
            </mesh>

            {/* Space Gallery Starfield */}
            {activeGallery.id === 'space' && (
              <Stars radius={45} depth={30} count={quality === 'high' ? 1800 : 700} factor={3.2} fade />
            )}

            {/* 3 Interactive Exhibits */}
            {activeGallery.exhibits.map((exhibit) => (
              <ExhibitPedestal
                key={exhibit.id}
                exhibit={exhibit}
                isSelected={selectedExhibit?.id === exhibit.id}
                onSelect={onSelectExhibit}
              />
            ))}
          </group>
        )}

        <Sparkles
          count={quality === 'high' ? 110 : 45}
          scale={[26, 12, 22]}
          position={[0, 5, -2]}
          size={2}
          speed={0.35}
          color={entered ? activeGallery.color : '#00f0ff'}
        />

        <MuseumCameraRig
          entered={entered}
          activeGalleryId={activeGallery.id}
          selectedExhibit={selectedExhibit}
        />
      </Canvas>
    </SceneErrorBoundary>
  );
}
