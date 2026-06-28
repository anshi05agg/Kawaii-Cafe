import { motion } from "motion/react";

export function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-primary/20 via-accent/20 to-secondary/20">
      <div className="text-center">
        <motion.div
          className="text-8xl mb-6"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
            ease: "easeInOut",
          }}
          style={{ willChange: "transform" }}
        >
          🧁
        </motion.div>
        <motion.h2
          className="text-3xl font-['Pacifico'] bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          style={{ willChange: "opacity" }}
        >
          Loading...
        </motion.h2>
      </div>
    </div>
  );
}
