"use client";

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import type { ThreeElements } from "@react-three/fiber";
import * as THREE from "three";
import { useMouseParallax } from "@/hooks/useMouseParallax";

declare global {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {}
  }
}


// ─────────────────────────────────────────────
// Node mesh — glowing sphere
// ─────────────────────────────────────────────
interface NodeProps {
  position: [number, number, number];
  scale: number;
  color: string;
  speed: number;
  offset: number;
}

function GlowNode({ position, scale, color, speed, offset }: NodeProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const baseY = position[1];
  const baseX = position[0];

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime * speed + offset;
    meshRef.current.position.y = baseY + Math.sin(t) * 0.4;
    meshRef.current.position.x = baseX + Math.cos(t * 0.7) * 0.15;
    meshRef.current.rotation.x = t * 0.3;
    meshRef.current.rotation.y = t * 0.5;
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <sphereGeometry args={[1, 12, 12]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.65}
        roughness={0.15}
        metalness={0.7}
        transparent
        opacity={0.85}
      />
    </mesh>
  );
}

// ─────────────────────────────────────────────
// Connection lines — properly memoized
// ─────────────────────────────────────────────
function NeuralConnections({
  positions,
}: {
  positions: [number, number, number][];
}) {
  // Build all line segments as a single LineSegments object for performance
  const { geometry, material } = useMemo(() => {
    const threshold = 4.5;
    const pts: THREE.Vector3[] = [];

    for (let i = 0; i < positions.length; i++) {
      for (let j = i + 1; j < positions.length; j++) {
        const dx = positions[i][0] - positions[j][0];
        const dy = positions[i][1] - positions[j][1];
        const dz = positions[i][2] - positions[j][2];
        if (dx * dx + dy * dy + dz * dz < threshold * threshold) {
          pts.push(
            new THREE.Vector3(...positions[i]),
            new THREE.Vector3(...positions[j])
          );
          if (pts.length / 2 >= 60) break; // cap at 60 connections
        }
      }
      if (pts.length / 2 >= 60) break;
    }

    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const mat = new THREE.LineBasicMaterial({
      color: "#FFC801",
      transparent: true,
      opacity: 0.12,
    });
    return { geometry: geo, material: mat };
  }, [positions]);

  return <lineSegments geometry={geometry} material={material} />;
}

// ─────────────────────────────────────────────
// Ambient particle cloud
// ─────────────────────────────────────────────
function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const count = 500;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color("#FFC801"),
      new THREE.Color("#FF9932"),
    ];
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 0] = (Math.random() - 0.5) * 40;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 25;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20 - 10;
      const c = palette[Math.floor(Math.random() * palette.length)];
      col[i * 3 + 0] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    return geo;
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.016;
    pointsRef.current.rotation.x =
      Math.sin(state.clock.elapsedTime * 0.008) * 0.04;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={0.065}
        vertexColors
        transparent
        opacity={0.5}
        sizeAttenuation
      />
    </points>
  );
}

// ─────────────────────────────────────────────
// Camera rig — mouse + scroll parallax
// ─────────────────────────────────────────────
function CameraRig() {
  const { camera } = useThree();
  const mousePos = useMouseParallax(0.04);
  const scrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      scrollY.current = window.scrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useFrame(() => {
    const targetX = mousePos.current.x * 1.8;
    const targetY =
      mousePos.current.y * 1.1 - scrollY.current * 0.0015;
    // Smooth lerp — 4% per frame
    camera.position.x += (targetX - camera.position.x) * 0.04;
    camera.position.y += (targetY - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

// ─────────────────────────────────────────────
// Scene composition
// ─────────────────────────────────────────────
function NeuralScene() {
  const nodeData = useMemo(() => {
    const colors = ["#6366f1", "#8b5cf6", "#06b6d4", "#a78bfa", "#22d3ee"];
    return Array.from({ length: 55 }, () => ({
      position: [
        (Math.random() - 0.5) * 22,
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 12 - 4,
      ] as [number, number, number],
      scale: 0.06 + Math.random() * 0.14,
      color: colors[Math.floor(Math.random() * colors.length)],
      speed: 0.2 + Math.random() * 0.5,
      offset: Math.random() * Math.PI * 2,
    }));
  }, []);

  return (
    <>
      <ambientLight intensity={0.25} />
      <pointLight position={[10, 10, 10]} intensity={1.0} color="#6366f1" />
      <pointLight position={[-10, -5, 5]} intensity={0.6} color="#06b6d4" />
      <pointLight position={[0, 5, -8]} intensity={0.45} color="#8b5cf6" />

      <ParticleField />
      <NeuralConnections positions={nodeData.map((n) => n.position)} />
      {nodeData.map((node, i) => (
        <GlowNode key={i} {...node} />
      ))}
      <CameraRig />
    </>
  );
}

// ─────────────────────────────────────────────
// Exported canvas — dynamic-imported (SSR=false)
// ─────────────────────────────────────────────
export default function NeuralCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 12], fov: 60 }}
      dpr={[1, 1.5]}
      performance={{ min: 0.5 }}
      gl={{
        antialias: false,
        alpha: true,
        powerPreference: "high-performance",
      }}
      style={{ background: "transparent" }}
    >
      <NeuralScene />
    </Canvas>
  );
}
