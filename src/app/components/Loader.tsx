import { motion } from "motion/react";
import { useEffect, useState } from "react";

interface LoaderProps {
  onLoadingComplete?: () => void;
}

export function Loader({ onLoadingComplete }: LoaderProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Simulate loading time for 3D assets or wait for Suspense
    const timer = setTimeout(() => {
      setIsVisible(false);
      if (onLoadingComplete) onLoadingComplete();
    }, 2000);

    return () => clearTimeout(timer);
  }, [onLoadingComplete]);

  if (!isVisible) return null;

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#FFF8E7]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      animate={{ opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="text-center">
        <motion.div
          className="text-8xl mb-6 relative"
          animate={{
            y: [0, -30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
            ease: "easeInOut",
          }}
        >
          🧁
          <motion.div 
             className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-16 h-4 bg-black/10 rounded-full blur-sm"
             animate={{
                scaleX: [1, 0.8, 1],
                opacity: [0.3, 0.1, 0.3]
             }}
             transition={{
                repeat: Infinity,
                duration: 1.5,
                ease: "easeInOut"
             }}
          />
        </motion.div>
        
        <motion.h2
          className="text-3xl font-['Pacifico'] text-[#FFC1CC]"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          Loading Sweetness...
        </motion.h2>
      </div>
    </motion.div>
  );
}
