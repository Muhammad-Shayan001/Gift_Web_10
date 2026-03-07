import { motion } from "motion/react";
import { useEffect, useState } from "react";

const Balloon = ({ color, left, delay, size }: { color: string; left: string; delay: number; size: number }) => (
  <motion.div
    initial={{ y: "110vh", opacity: 0 }}
    animate={{ y: "-20vh", opacity: [0, 1, 1, 0] }}
    transition={{
      duration: 15,
      repeat: Infinity,
      delay,
      ease: "linear",
    }}
    style={{ left, width: size, height: size * 1.2 }}
    className="absolute rounded-full pointer-events-none"
  >
    <div
      className="w-full h-full rounded-full relative"
      style={{ backgroundColor: color, boxShadow: `inset -10px -10px 20px rgba(0,0,0,0.2), 0 0 20px ${color}44` }}
    >
      <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-1 h-4 bg-white/20" />
    </div>
  </motion.div>
);

export const FloatingBalloons = () => {
  const [balloons, setBalloons] = useState<{ id: number; color: string; left: string; delay: number; size: number }[]>([]);

  useEffect(() => {
    const colors = ["#ff00ff", "#00ffff", "#ffd700", "#ff4d4d", "#4dff4d"];
    const newBalloons = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      color: colors[Math.floor(Math.random() * colors.length)],
      left: `${Math.random() * 100}%`,
      delay: Math.random() * 10,
      size: 40 + Math.random() * 40,
    }));
    setBalloons(newBalloons);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {balloons.map((b) => (
        <Balloon key={b.id} {...b} />
      ))}
    </div>
  );
};
