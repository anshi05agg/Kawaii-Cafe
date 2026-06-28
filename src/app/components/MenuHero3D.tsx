import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment } from "@react-three/drei";
import * as THREE from "three";

function Donut(props: any) {
  const meshRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01;
      meshRef.current.rotation.y += 0.01;
    }
  });

  const color = props.color || "#FFC1CC";

  return (
    <group ref={meshRef} {...props}>
      {/* Donut Base */}
      <mesh>
        <torusGeometry args={[0.8, 0.35, 16, 32]} />
        <meshStandardMaterial color="#D4A373" roughness={0.4} />
      </mesh>
      {/* Frosting (Slightly larger torus, scaled Y) */}
      <mesh position={[0, 0.1, 0]}>
        <torusGeometry args={[0.8, 0.36, 16, 32, Math.PI * 2]} />
        <meshStandardMaterial color={color} roughness={0.2} metalness={0.1} />
      </mesh>
      {/* Sprinkles (Random small cylinders) */}
      {[...Array(12)].map((_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        const radius = 0.8;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        return (
          <mesh key={i} position={[x, 0.45, z]} rotation={[Math.random(), Math.random(), Math.random()]}>
            <capsuleGeometry args={[0.03, 0.15, 4, 8]} />
            <meshStandardMaterial color={i % 2 === 0 ? "#FFF" : "#FFD700"} />
          </mesh>
        );
      })}
    </group>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.8} />
      <directionalLight position={[5, 10, 5]} intensity={1.5} />
      <Environment preset="city" />
      
      <Float speed={1.5} rotationIntensity={1} floatIntensity={1}>
        <Donut position={[-6, 2, -5]} color="#FFC1CC" rotation={[0.5, 0.5, 0]} scale={0.8} />
        <Donut position={[6, -2, -5]} color="#A8D5BA" rotation={[-0.5, 0.2, 0]} scale={0.9} />
        <Donut position={[5, 3, -8]} color="#D8BFD8" rotation={[0.2, 0.5, 0.5]} scale={0.7} />
        <Donut position={[-5, -3, -6]} color="#FFF8E7" rotation={[0.5, -0.5, 0]} scale={0.6} />
      </Float>
    </>
  );
}

export function MenuHero3D() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden h-[400px]">
      <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 8], fov: 45 }}>
        <Scene />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/80" />
    </div>
  );
}
