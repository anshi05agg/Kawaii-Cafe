import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment } from "@react-three/drei";
import * as THREE from "three";

// --- Shared Canvas Wrapper ---
const IconCanvas = ({ children }: { children: React.ReactNode }) => (
  <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 4], fov: 50 }}>
    <ambientLight intensity={0.8} />
    <spotLight position={[5, 5, 5]} intensity={1} angle={0.3} penumbra={1} />
    <pointLight position={[-2, -2, -2]} intensity={0.5} />
    {children}
  </Canvas>
);

// --- 3D Models ---

function HeartModel(props: any) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
      // Pulse scale
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.1;
      meshRef.current.scale.set(scale, scale, scale);
    }
  });

  const shape = new THREE.Shape();
  const x = 0, y = 0;
  shape.moveTo(x + 0.25, y + 0.25);
  shape.bezierCurveTo(x + 0.25, y + 0.25, x + 0.20, y, x, y);
  shape.bezierCurveTo(x - 0.30, y, x - 0.30, y + 0.35, x - 0.30, y + 0.35);
  shape.bezierCurveTo(x - 0.30, y + 0.55, x - 0.10, y + 0.77, x + 0.25, y + 0.95);
  shape.bezierCurveTo(x + 0.60, y + 0.77, x + 0.80, y + 0.55, x + 0.80, y + 0.35);
  shape.bezierCurveTo(x + 0.80, y + 0.35, x + 0.80, y, x + 0.50, y);
  shape.bezierCurveTo(x + 0.35, y, x + 0.25, y + 0.25, x + 0.25, y + 0.25);

  const geometry = new THREE.ExtrudeGeometry(shape, { 
    depth: 0.2, 
    bevelEnabled: true, 
    bevelSegments: 2, 
    steps: 2, 
    bevelSize: 0.05, 
    bevelThickness: 0.05 
  });
  geometry.center();

  return (
    <mesh ref={meshRef} {...props} geometry={geometry}>
      <meshStandardMaterial color="#FFC1CC" emissive="#FFC1CC" emissiveIntensity={0.2} roughness={0.3} metalness={0.1} />
    </mesh>
  );
}

function CoffeeModel(props: any) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      // Gentle floating rotation
      groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 1) * 0.1;
      groupRef.current.rotation.y += 0.005;
    }
  });

  return (
    <group ref={groupRef} {...props}>
      {/* Cup Body */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.6, 0.4, 0.8, 32]} />
        <meshStandardMaterial color="#FFF8E7" roughness={0.5} />
      </mesh>
      {/* Liquid */}
      <mesh position={[0, 0.35, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.5, 32]} />
        <meshStandardMaterial color="#5C4033" roughness={0.8} />
      </mesh>
      {/* Handle */}
      <mesh position={[0.4, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.25, 0.08, 16, 32, Math.PI]} />
        <meshStandardMaterial color="#FFF8E7" roughness={0.5} />
      </mesh>
    </group>
  );
}

function StarModel(props: any) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z += 0.01;
      meshRef.current.rotation.y += 0.01;
    }
  });

  const shape = new THREE.Shape();
  const outerRadius = 0.6;
  const innerRadius = 0.3;
  const points = 5;

  for (let i = 0; i < points * 2; i++) {
    const radius = i % 2 === 0 ? outerRadius : innerRadius;
    const angle = (i * Math.PI) / points;
    if (i === 0) shape.moveTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
    else shape.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
  }
  shape.closePath();

  const geometry = new THREE.ExtrudeGeometry(shape, { 
    depth: 0.15, 
    bevelEnabled: true, 
    bevelSegments: 2, 
    steps: 2, 
    bevelSize: 0.05, 
    bevelThickness: 0.05 
  });
  geometry.center();

  return (
    <mesh ref={meshRef} {...props} geometry={geometry}>
      <meshStandardMaterial color="#FFD700" emissive="#FFD700" emissiveIntensity={0.2} roughness={0.2} metalness={0.6} />
    </mesh>
  );
}

// --- Exports ---

export function Heart3D() {
  return (
    <IconCanvas>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <HeartModel scale={1.5} />
      </Float>
    </IconCanvas>
  );
}

export function Coffee3D() {
  return (
    <IconCanvas>
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
        <CoffeeModel scale={1.8} />
      </Float>
    </IconCanvas>
  );
}

export function Star3D() {
  return (
    <IconCanvas>
      <Float speed={3} rotationIntensity={1} floatIntensity={0.5}>
        <StarModel scale={1.5} />
      </Float>
    </IconCanvas>
  );
}
