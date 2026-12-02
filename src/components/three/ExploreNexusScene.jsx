import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html, OrbitControls, Sparkles } from '@react-three/drei';
import SceneErrorBoundary from './SceneErrorBoundary';

function NexusCore({ nodes, activeFilter, selectedNodeId, onSelectNode }) {
  const ringLeftRef = useRef();
  const ringRightRef = useRef();

  useFrame((_, delta) => {
    if (ringLeftRef.current) ringLeftRef.current.rotation.y += delta * 0.25;
    if (ringRightRef.current) ringRightRef.current.rotation.y -= delta * 0.25;
  });

  const cityNodes = nodes.filter((n) => n.realm === 'city');
  const museumNodes = nodes.filter((n) => n.realm === 'museum');

  return (
    <group>
      {/* Connecting Quantum Energy Bridge */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.06, 0.06, 11, 12]} />
        <meshBasicMaterial color="#00f0ff" transparent opacity={0.45} />
      </mesh>

      {/* Smart City 2050 Core */}
      <group position={[-5.5, 0, 0]} visible={activeFilter !== 'museum'}>
        <Float speed={1.8} floatIntensity={0.25}>
          <mesh>
            <icosahedronGeometry args={[1.45, 1]} />
            <meshStandardMaterial
              color="#071a38"
              emissive="#00f0ff"
              emissiveIntensity={1.1}
              wireframe
            />
          </mesh>
        </Float>
        <group ref={ringLeftRef}>
          <mesh rotation={[Math.PI / 2.2, 0.2, 0]}>
            <torusGeometry args={[3.4, 0.04, 8, 48]} />
            <meshBasicMaterial color="#00f0ff" transparent opacity={0.5} />
          </mesh>
          {cityNodes.map((node, i) => {
            const angle = (i / cityNodes.length) * Math.PI * 2;
            const x = Math.cos(angle) * 3.4;
            const z = Math.sin(angle) * 3.4;
            const active = selectedNodeId === node.id;
            return (
              <group key={node.id} position={[x, Math.sin(angle * 2) * 0.45, z]}>
                <mesh onClick={() => onSelectNode(node)}>
                  <sphereGeometry args={[active ? 0.34 : 0.24, 14, 14]} />
                  <meshStandardMaterial color="#fff" emissive={node.color} emissiveIntensity={1.5} />
                </mesh>
                <Html position={[0, 0.55, 0]} center>
                  <button
                    type="button"
                    onClick={() => onSelectNode(node)}
                    style={{
                      padding: '0.24rem 0.58rem',
                      borderRadius: 999,
                      border: `1px solid ${node.color}`,
                      background: active ? node.color : 'rgba(4, 9, 24, 0.86)',
                      color: active ? '#040711' : '#fff',
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: '0.62rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {node.shortName}
                  </button>
                </Html>
              </group>
            );
          })}
        </group>
      </group>

      {/* Future Museum Core */}
      <group position={[5.5, 0, 0]} visible={activeFilter !== 'city'}>
        <Float speed={1.8} floatIntensity={0.25}>
          <mesh>
            <octahedronGeometry args={[1.45, 1]} />
            <meshStandardMaterial
              color="#1b0933"
              emissive="#ff2e93"
              emissiveIntensity={1.1}
              wireframe
            />
          </mesh>
        </Float>
        <group ref={ringRightRef}>
          <mesh rotation={[Math.PI / 2.2, -0.2, 0]}>
            <torusGeometry args={[3.4, 0.04, 8, 48]} />
            <meshBasicMaterial color="#ff2e93" transparent opacity={0.5} />
          </mesh>
          {museumNodes.map((node, i) => {
            const angle = (i / museumNodes.length) * Math.PI * 2;
            const x = Math.cos(angle) * 3.4;
            const z = Math.sin(angle) * 3.4;
            const active = selectedNodeId === node.id;
            return (
              <group key={node.id} position={[x, Math.cos(angle * 2) * 0.45, z]}>
                <mesh onClick={() => onSelectNode(node)}>
                  <sphereGeometry args={[active ? 0.34 : 0.24, 14, 14]} />
                  <meshStandardMaterial color="#fff" emissive={node.color} emissiveIntensity={1.5} />
                </mesh>
                <Html position={[0, 0.55, 0]} center>
                  <button
                    type="button"
                    onClick={() => onSelectNode(node)}
                    style={{
                      padding: '0.24rem 0.58rem',
                      borderRadius: 999,
                      border: `1px solid ${node.color}`,
                      background: active ? node.color : 'rgba(4, 9, 24, 0.86)',
                      color: active ? '#040711' : '#fff',
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: '0.62rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {node.shortName}
                  </button>
                </Html>
              </group>
            );
          })}
        </group>
      </group>
    </group>
  );
}

export default function ExploreNexusScene({
  nodes,
  activeFilter,
  selectedNodeId,
  onSelectNode,
  quality = 'high',
}) {
  return (
    <SceneErrorBoundary>
      <Canvas
        dpr={quality === 'high' ? [1, 1.6] : [1, 1.1]}
        camera={{ position: [0, 5.2, 16.5], fov: 45 }}
        style={{ width: '100%', height: '100%' }}
      >
        <color attach="background" args={['#040711']} />
        <ambientLight intensity={0.6} />
        <pointLight position={[-6, 6, 6]} intensity={24} color="#00f0ff" />
        <pointLight position={[6, 6, 6]} intensity={24} color="#ff2e93" />

        <NexusCore
          nodes={nodes}
          activeFilter={activeFilter}
          selectedNodeId={selectedNodeId}
          onSelectNode={onSelectNode}
        />

        <Sparkles count={quality === 'high' ? 90 : 35} scale={[22, 10, 14]} size={1.8} color="#00f0ff" />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.35} />
      </Canvas>
    </SceneErrorBoundary>
  );
}
