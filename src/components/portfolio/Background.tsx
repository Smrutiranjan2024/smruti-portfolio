import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Decorative animated background:
 * - Floating gradient blobs
 * - Subtle mouse-follow spotlight
 * Respects prefers-reduced-motion.
 */
export function Background() {
  const reduce = useReducedMotion();
  const [pos, setPos] = useState({ x: 50, y: 30 });

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: MouseEvent) => {
      setPos({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div
        className="absolute -top-32 -left-32 h-[28rem] w-[28rem] rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--blue), transparent 70%)", animation: reduce ? undefined : "blobA 18s ease-in-out infinite" }}
      />
      <div
        className="absolute top-1/3 -right-40 h-[32rem] w-[32rem] rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--cyan), transparent 70%)", animation: reduce ? undefined : "blobB 22s ease-in-out infinite" }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-[26rem] w-[26rem] rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--primary), transparent 70%)", animation: reduce ? undefined : "blobA 26s ease-in-out infinite reverse" }}
      />
      {!reduce && (
        <div
          className="absolute inset-0 transition-[background] duration-300"
          style={{
            background: `radial-gradient(600px circle at ${pos.x}% ${pos.y}%, color-mix(in oklab, var(--cyan) 8%, transparent), transparent 60%)`,
          }}
        />
      )}
      <style>{`
        @keyframes blobA { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(40px,-30px) scale(1.1)} }
        @keyframes blobB { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(-40px,30px) scale(1.08)} }
      `}</style>
    </div>
  );
}
