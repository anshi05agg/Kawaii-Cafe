import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import * as THREE from "three";

function SleepingCat() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current) {
      // Breathing animation
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.02;
      group.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <group ref={group} position={[0, -0.5, 0]} rotation={[0, -Math.PI / 4, 0]}>
      {/* Body */}
      <mesh position={[0, 0.4, 0]} scale={[1.2, 0.8, 1]}>
        <sphereGeometry args={[0.8, 32, 32]} />
        <meshStandardMaterial color="#FFF" />
      </mesh>
      
      {/* Head */}
      <mesh position={[0.9, 0.3, 0.2]} scale={[0.7, 0.6, 0.7]}>
        <sphereGeometry args={[0.6, 32, 32]} />
        <meshStandardMaterial color="#FFF" />
      </mesh>

      {/* Ears */}
      <mesh position={[1.1, 0.7, 0.4]} rotation={[0, 0, -0.2]}>
        <coneGeometry args={[0.15, 0.3, 32]} />
        <meshStandardMaterial color="#FFC1CC" />
      </mesh>
      <mesh position={[0.7, 0.7, 0.4]} rotation={[0, 0, 0.2]}>
        <coneGeometry args={[0.15, 0.3, 32]} />
        <meshStandardMaterial color="#FFC1CC" />
      </mesh>

      {/* Tail (Curved cylinder approximated) */}
      <mesh position={[-1, 0.2, -0.2]} rotation={[0, 0, Math.PI / 3]}>
        <capsuleGeometry args={[0.1, 0.8, 4, 8]} />
        <meshStandardMaterial color="#FFF" />
      </mesh>

      {/* Zzz Particles */}
      <group position={[1.2, 1, 0]}>
        <mesh position={[0.2, 0.2, 0]}>
           <torusGeometry args={[0.1, 0.02, 8, 16]} />
           <meshBasicMaterial color="#A8D5BA" />
        </mesh>
      </group>
    </group>
  );
}

export function Footer3D() {
  return (
    <div className="h-32 w-full max-w-xs mx-auto overflow-hidden">
      <Canvas camera={{ position: [0, 1, 3], fov: 40 }}>
        <ambientLight intensity={0.8} />
        <spotLight position={[5, 5, 5]} intensity={0.5} />
        <Environment preset="city" />
        <SleepingCat />
      </Canvas>
    </div>
  );
}
