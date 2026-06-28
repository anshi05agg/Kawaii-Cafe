import { useTheme } from "next-themes";
import { motion } from "motion/react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="relative w-10 h-10 flex items-center justify-center overflow-hidden rounded-full hover:bg-accent/50 transition-colors"
      aria-label="Toggle theme"
    >
      {/* Sun Icon */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center text-foreground"
        initial={false}
        animate={{
          y: isDark ? 20 : 0,
          opacity: isDark ? 0 : 1,
          rotate: isDark ? 100 : 0,
        }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
      >
        <svg
          width="26"
          height="26"
          viewBox="0 0 26 26"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M4.20898 9.35811L0.524416 13.0181L4.18438 16.7026L4.16699 21.8951L9.35948 21.9125L13.0181 25.5957L16.7013 21.9371L21.8951 21.9545L21.9125 16.7607L25.5957 13.102L21.9371 9.41881L21.9545 4.22643L16.7621 4.20903L13.1021 0.524412L9.41743 4.18443L4.22637 4.16704L4.20898 9.35811Z"
            fill="currentColor"
          />
          <circle
            cx="13.0601"
            cy="13.06"
            r="4.82143"
            transform="rotate(0.191922 13.0601 13.06)"
            fill="currentColor"
            className="text-background"
          />
        </svg>
      </motion.div>

      {/* Moon Icon */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center text-foreground"
        initial={false}
        animate={{
          y: isDark ? 0 : 20,
          opacity: isDark ? 1 : 0,
          rotate: isDark ? 0 : 50,
        }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
      >
        <svg
          width="23"
          height="27"
          viewBox="0 0 23 27"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="scale-75"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16.0743 2.03269C13.1113 3.93631 11.4754 8.15542 12.2677 12.649C13.257 18.2593 17.6566 22.1729 22.0946 21.3904C22.1685 21.3774 22.242 21.3631 22.3151 21.3476C20.6731 23.0752 18.4838 24.3113 15.9565 24.7569C9.67638 25.8643 3.68761 21.6709 2.58025 15.3908C1.47289 9.1106 5.66627 3.12184 11.9464 2.01448C13.3543 1.76624 14.7475 1.78438 16.0743 2.03269Z"
            fill="currentColor"
          />
        </svg>
      </motion.div>
    </motion.button>
  );
}
