import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Heart(props: any) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
      meshRef.current.rotation.y += 0.01;
      
      // Parallax effect
      const { x, y } = state.pointer;
      meshRef.current.position.x += (x * 2 - meshRef.current.position.x) * 0.02;
      meshRef.current.position.y += (-y * 2 - meshRef.current.position.y) * 0.02;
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

  const geometry = new THREE.ExtrudeGeometry(shape, { depth: 0.2, bevelEnabled: true, bevelSegments: 2, steps: 2, bevelSize: 0.05, bevelThickness: 0.05 });
  geometry.center(); // Center the geometry

  return (
    <mesh ref={meshRef} {...props} geometry={geometry}>
      <meshStandardMaterial color="#FFC1CC" emissive="#FFC1CC" emissiveIntensity={0.2} roughness={0.3} metalness={0.1} />
    </mesh>
  );
}

function Star(props: any) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z += 0.005;
      meshRef.current.rotation.y += 0.01;
      
      // Parallax effect
      const { x, y } = state.pointer;
      meshRef.current.position.x += (x * 3 - meshRef.current.position.x) * 0.01;
      meshRef.current.position.y += (-y * 3 - meshRef.current.position.y) * 0.01;
    }
  });

  const shape = new THREE.Shape();
  const outerRadius = 0.5;
  const innerRadius = 0.25;
  const points = 5;

  for (let i = 0; i < points * 2; i++) {
    const radius = i % 2 === 0 ? outerRadius : innerRadius;
    const angle = (i * Math.PI) / points;
    if (i === 0) shape.moveTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
    else shape.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
  }
  shape.closePath();

  const geometry = new THREE.ExtrudeGeometry(shape, { depth: 0.1, bevelEnabled: true, bevelSegments: 1, steps: 1, bevelSize: 0.02, bevelThickness: 0.02 });
  geometry.center();

  return (
    <mesh ref={meshRef} {...props} geometry={geometry}>
      <meshStandardMaterial color="#FFF8E7" emissive="#FFF8E7" emissiveIntensity={0.3} roughness={0.2} />
    </mesh>
  );
}

export function FloatingObjects() {
  return (
    <group>
      <Heart position={[-3, 2, -2]} rotation={[0, 0, 0.2]} scale={0.8} />
      <Heart position={[3, -1, -3]} rotation={[0, 0, -0.2]} scale={0.6} />
      <Star position={[2, 2.5, -4]} rotation={[0, 0, 0]} scale={0.5} />
      <Star position={[-2, -2, -2]} rotation={[0, 0, 0.5]} scale={0.4} />
      <mesh position={[4, 1, -5]}>
         <sphereGeometry args={[0.3, 16, 16]} />
         <meshStandardMaterial color="#A8D5BA" roughness={0.4} />
      </mesh>
      <mesh position={[-4, 0, -4]}>
         <sphereGeometry args={[0.2, 16, 16]} />
         <meshStandardMaterial color="#D8BFD8" roughness={0.4} />
      </mesh>
    </group>
  );
}
