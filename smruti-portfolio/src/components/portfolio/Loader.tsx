import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

export function Loader() {
  const [done, setDone] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const t = setTimeout(() => setDone(true), reduceMotion ? 400 : 1400);
    return () => clearTimeout(t);
  }, [reduceMotion]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.5 }}
          className="fixed inset-0 z-[100] bg-background flex items-center justify-center"
          role="status"
          aria-live="polite"
          aria-busy="true"
          aria-label="Loading portfolio"
        >
          <div className="text-center">
            {reduceMotion ? (
              <div
                aria-hidden="true"
                className="w-16 h-16 mx-auto mb-6 rounded-full border-2 border-cyan/40"
              />
            ) : (
              <motion.div
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 mx-auto mb-6 rounded-full border-2 border-transparent border-t-cyan border-r-blue"
              />
            )}
            <div className="font-display text-2xl font-bold text-gradient" aria-hidden="true">
              {"<SRS />"}
            </div>
            <p className="text-xs text-muted-foreground mt-2 font-mono">Loading portfolio...</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
