import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, PerspectiveCamera, ContactShadows, Image } from "@react-three/drei";
import { motion } from "motion/react";
import { Link } from "react-router";
import { Button } from "./Button";
import { FloatingObjects } from "./FloatingObjects";
import * as THREE from "three";

function Cupcake(props: any) {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  return (
    <group ref={meshRef} {...props}>
      <Image 
        url="/images/cute-cartoon-cupcake-with-heart-sprinkles-smiling-face-kids_1294665-4712.avif"
        transparent
        scale={[3, 3]}
      />
    </group>
  );
}

function Scene() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 6]} fov={50} />
      <ambientLight intensity={0.8} color="#FFF8E7" />
      <directionalLight position={[5, 10, 5]} intensity={1.5} color="#ffffff" castShadow />
      <spotLight position={[-5, 5, 2]} intensity={1} color="#FFC1CC" />
      
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <Cupcake position={[2, 0, 0]} />
      </Float>
      
      <FloatingObjects />
      
      <Environment preset="city" />
      <ContactShadows position={[0, -2, 0]} opacity={0.4} scale={10} blur={2.5} far={4} color="#5C4033" />
    </>
  );
}

export function Hero3D() {
  return (
    <section className="relative h-[90vh] w-full overflow-hidden bg-gradient-to-br from-primary/10 via-accent/10 to-secondary/10">
      <div className="absolute inset-0 z-0">
        <Canvas dpr={[1, 1.5]} shadows camera={{ position: [0, 0, 6], fov: 50 }} gl={{ antialias: true }}>
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </Canvas>
      </div>
      
      {/* Content Overlay */}
      <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between pointer-events-auto">
          {/* Text Content */}
          <div className="max-w-2xl relative z-20">
          <motion.h1 
            className="text-5xl md:text-7xl lg:text-8xl font-['Pacifico'] mb-6 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent drop-shadow-sm pb-2 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Sweet Moments,
            <br />
            Softer Smiles
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-muted-foreground mb-8 font-medium"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            Welcome to Kawaii Café
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          >
            <Link to="/menu">
                <Button className="text-lg px-8 py-6 h-auto shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
                  Explore Menu 🍰
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
