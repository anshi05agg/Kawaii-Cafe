import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Float } from "@react-three/drei";

function FloatingItem({ geometry, material, position, rotation, scale, floatSpeed, rotationIntensity, driftSpeed }: any) {
  const meshRef = useRef<THREE.Group>(null);
  
  // Continuous drift animation
  useFrame((state, delta) => {
    if (meshRef.current) {
      // Drift upwards
      meshRef.current.position.y += driftSpeed * delta;
      
      // Wrap around screen
      if (meshRef.current.position.y > 15) {
        meshRef.current.position.y = -15;
        // Randomize X slightly when resetting
        meshRef.current.position.x = (Math.random() - 0.5) * 25;
      }
    }
  });

  return (
    <group ref={meshRef} position={position}>
      <Float speed={floatSpeed} rotationIntensity={rotationIntensity} floatIntensity={1} floatingRange={[-0.5, 0.5]}>
        <mesh 
          geometry={geometry} 
          material={material} 
          rotation={rotation} 
          scale={scale} 
        />
      </Float>
    </group>
  );
}

function KawaiiBackground() {
  // Geometries
  const donutGeometry = useMemo(() => new THREE.TorusGeometry(0.4, 0.18, 16, 32), []);
  const sprinkleGeometry = useMemo(() => new THREE.CapsuleGeometry(0.08, 0.4, 4, 8), []);
  
  const starGeometry = useMemo(() => {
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
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.15, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02 });
    geo.center();
    return geo;
  }, []);

  // Materials
  const materials = useMemo(() => [
    new THREE.MeshStandardMaterial({ color: "#FFC1CC", roughness: 0.3 }), // Pink
    new THREE.MeshStandardMaterial({ color: "#87CEEB", roughness: 0.3 }), // Blue
    new THREE.MeshStandardMaterial({ color: "#FFFDD0", roughness: 0.3 }), // Cream
    new THREE.MeshStandardMaterial({ color: "#D8BFD8", roughness: 0.3 }), // Purple
    new THREE.MeshStandardMaterial({ color: "#FFD700", roughness: 0.3 }), // Gold
  ], []);

  // Generate Items
  const items = useMemo(() => {
    const temp = [];
    // 25 items scattered for better coverage
    for (let i = 0; i < 25; i++) {
      const type = i % 3; // 0: Donut, 1: Star, 2: Sprinkle
      let geo: THREE.BufferGeometry = donutGeometry;
       let scale = 1;
       
       if (type === 1) {
         geo = starGeometry;
         scale = 0.8;
       } else if (type === 2) {
         geo = sprinkleGeometry;
         scale = 1.2;
       }

      temp.push({
        geometry: geo,
        material: materials[i % materials.length],
        position: [
          (Math.random() - 0.5) * 25, // X
          (Math.random() - 0.5) * 30, // Y - spread wider for drift
          (Math.random() - 0.5) * 10 - 5 // Z
        ],
        rotation: [Math.random() * Math.PI, Math.random() * Math.PI, 0],
        scale: scale,
        floatSpeed: 1 + Math.random(), // Random float speed 1-2
        rotationIntensity: 0.5 + Math.random(), // Random rotation 0.5-1.5
        driftSpeed: 0.2 + Math.random() * 0.3, // Random upward drift speed
        key: i
      });
    }
    return temp;
  }, [donutGeometry, starGeometry, sprinkleGeometry, materials]);

  return (
    <>
      {items.map((item) => (
        <FloatingItem 
          key={item.key}
          geometry={item.geometry}
          material={item.material}
          position={item.position}
          rotation={item.rotation}
          scale={item.scale}
          floatSpeed={item.floatSpeed}
          rotationIntensity={item.rotationIntensity}
          driftSpeed={item.driftSpeed}
        />
      ))}
    </>
  );
}

export function GlobalBackground3D() {
  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none opacity-60">
      <Canvas camera={{ position: [0, 0, 15], fov: 50 }} dpr={[1, 1.5]} gl={{ antialias: true }}>
        <ambientLight intensity={0.8} />
        <pointLight position={[10, 10, 10]} intensity={0.5} color="#fff" />
        <pointLight position={[-10, -10, -5]} intensity={0.5} color="#FFC1CC" />
        <KawaiiBackground />
      </Canvas>
    </div>
  );
}
