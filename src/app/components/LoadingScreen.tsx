import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

export function LoadingScreen() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return;

    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => setVisible(false), 180);
          return 100;
        }
        return p + Math.random() * 24 + 14;
      });
    }, 55);

    return () => clearInterval(interval);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loading"
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
          className="fixed inset-0 z-[999999] flex flex-col items-center justify-center gap-6"
          style={{ background: "var(--surface-page)" }}
        >
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="relative"
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 via-violet-500 to-cyan-500 flex items-center justify-center shadow-[0_0_50px_rgba(59,130,246,0.45)]">
              <span
                className="text-white keep-white font-bold text-2xl"
                style={{ fontFamily: "Poppins, sans-serif" }}
              >
                P
              </span>
            </div>
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500 via-violet-500 to-cyan-500 blur-xl opacity-35 animate-pulse" />
          </motion.div>

          {/* Name */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.1 }}
            className="text-center"
          >
            <h1
              className="text-2xl font-bold gradient-text"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              Preyal Modi
            </h1>
            <p
              className="text-[#A1A1AA] text-xs mt-1"
              style={{ fontFamily: "JetBrains Mono, monospace" }}
            >
              Loading portfolio...
            </p>
          </motion.div>

          {/* Progress bar */}
          <div className="w-44">
            <div
              className="h-[2px] w-full rounded-full overflow-hidden"
              style={{ background: "var(--border-subtle)" }}
            >
              <motion.div
                className="h-full bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-500 rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ duration: 0.15, ease: "easeOut" }}
              />
            </div>
            <p
              className="text-[#71717A] text-[11px] text-right mt-1.5"
              style={{ fontFamily: "JetBrains Mono, monospace" }}
            >
              {Math.min(Math.round(progress), 100)}%
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
