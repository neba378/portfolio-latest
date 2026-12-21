"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

interface SceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

function ArchitecturalRig({ scrollProgressRef }: SceneProps) {
  const coreGroupRef = useRef<THREE.Group>(null);
  const innerPolyRef = useRef<THREE.Mesh>(null);
  const outerWireRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const knotRef = useRef<THREE.Mesh>(null);

  const nodes = useMemo(() => {
    const items: { pos: [number, number, number]; scale: number; speed: number }[] = [];
    for (let i = 0; i < 16; i++) {
      const x = (i - 6) * 1.65;
      const y = Math.sin(i * 1.25) * 2.25;
      const z = -3.4 - (i % 4) * 1.05;
      items.push({
        pos: [x, y, z],
        scale: 0.14 + (i % 3) * 0.08,
        speed: 0.45 + (i % 4) * 0.2,
      });
    }
    return items;
  }, []);

  useFrame((state, delta) => {
    const progress = scrollProgressRef.current;
    const t = state.clock.elapsedTime;

    // Smooth camera pan across the 5-section spatial corridor
    const targetCamX = progress * 10 - 5 + state.pointer.x * 0.55;
    const targetCamY = state.pointer.y * 0.35 + 0.15;
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetCamX, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetCamY, 0.05);
    state.camera.lookAt(progress * 10 - 5, 0, -1.5);

    if (coreGroupRef.current) {
      coreGroupRef.current.position.x = THREE.MathUtils.lerp(
        coreGroupRef.current.position.x,
        progress * 10 - 2.6,
        0.06
      );
      coreGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        coreGroupRef.current.rotation.y,
        state.pointer.x * 0.35,
        0.05
      );
    }

    if (innerPolyRef.current) {
      innerPolyRef.current.rotation.y += delta * 0.18;
      innerPolyRef.current.rotation.x = Math.sin(t * 0.35) * 0.25;
    }

    if (outerWireRef.current) {
      outerWireRef.current.rotation.y -= delta * 0.12;
      outerWireRef.current.rotation.z += delta * 0.07;
    }

    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.14;
      ringARef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.25) * 0.14;
    }

    if (ringBRef.current) {
      ringBRef.current.rotation.z -= delta * 0.1;
      ringBRef.current.rotation.y = Math.PI / 4 + Math.cos(t * 0.2) * 0.18;
    }

    if (knotRef.current) {
      knotRef.current.rotation.x += delta * 0.1;
      knotRef.current.rotation.y += delta * 0.14;
    }
  });

  return (
    <group>
      <ambientLight intensity={0.5} />
      <directionalLight position={[6, 8, 6]} intensity={1.3} color="#F8F8F8" />
      <pointLight position={[-4, 2, 4]} intensity={2.2} color="#27AE60" />
      <pointLight position={[6, -3, 2]} intensity={1.0} color="#454E56" />

      {/* Architectural Horizon Grid Floor */}
      <gridHelper
        args={[46, 46, "#27AE60", "#222837"]}
        position={[0, -3.4, -3]}
      />

      {/* Multi-Layered 3D Architectural Sculpture */}
      <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.45}>
        <group ref={coreGroupRef} position={[-2.6, 0.2, -2.5]}>
          {/* Solid Dark Metallic Core */}
          <mesh ref={innerPolyRef}>
            <dodecahedronGeometry args={[1.25, 0]} />
            <meshStandardMaterial
              color="#222837"
              roughness={0.28}
              metalness={0.85}
            />
          </mesh>

          {/* Emerald Architectural Wireframe Cage */}
          <mesh ref={outerWireRef} scale={1.45}>
            <icosahedronGeometry args={[1.25, 1]} />
            <meshBasicMaterial color="#27AE60" wireframe transparent opacity={0.34} />
          </mesh>

          {/* Precision Torus Knot Accent */}
          <mesh ref={knotRef} scale={0.55}>
            <torusKnotGeometry args={[1.1, 0.12, 96, 12]} />
            <meshStandardMaterial
              color="#27AE60"
              roughness={0.3}
              metalness={0.75}
              wireframe
              transparent
              opacity={0.28}
            />
          </mesh>

          {/* Dual Orbital Rings */}
          <mesh ref={ringARef}>
            <torusGeometry args={[2.35, 0.022, 16, 100]} />
            <meshBasicMaterial color="#27AE60" transparent opacity={0.45} />
          </mesh>

          <mesh ref={ringBRef}>
            <torusGeometry args={[2.75, 0.015, 16, 100]} />
            <meshBasicMaterial color="#454E56" transparent opacity={0.55} />
          </mesh>
        </group>
      </Float>

      {/* Spatial Architectural Polyhedra Along the Corridor */}
      {nodes.map((n, idx) => (
        <Float key={idx} speed={n.speed} rotationIntensity={0.9} floatIntensity={0.8}>
          <mesh position={n.pos} scale={n.scale}>
            {idx % 2 === 0 ? (
              <octahedronGeometry args={[1, 0]} />
            ) : (
              <boxGeometry args={[1, 1, 1]} />
            )}
            <meshStandardMaterial
              color={idx % 3 === 0 ? "#27AE60" : "#454E56"}
              wireframe={idx % 2 === 0}
              roughness={0.35}
              metalness={0.75}
              transparent
              opacity={0.45}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

export default function Scene3D({ scrollProgressRef }: SceneProps) {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [-5, 0.15, 6.4], fov: 48 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ArchitecturalRig scrollProgressRef={scrollProgressRef} />
      </Canvas>
    </div>
  );
}
