import { motion } from "motion/react";
import { useState } from "react";
import confetti from "canvas-confetti";

export const CakeSection = () => {
  const [candlesLit, setCandlesLit] = useState(true);

  const handleBlowOut = () => {
    if (!candlesLit) return;
    setCandlesLit(false);
    confetti({
      particleCount: 100,
      spread: 160,
      origin: { y: 0.8 },
      colors: ["#ffffff", "#ffd700"]
    });
    
    // Reset after a few seconds
    setTimeout(() => setCandlesLit(true), 5000);
  };

  return (
    <section className="py-24 px-4 flex flex-col items-center justify-center">
      <div className="relative cursor-pointer group flex flex-col items-center" onClick={handleBlowOut}>
        {/* Candles */}
        <div className="flex justify-center gap-4 mb-[-10px] relative z-10 w-full">
          {[1, 2, 3].map((i) => (
            <div key={i} className="w-3 h-12 bg-neon-cyan rounded-t-full relative">
              {candlesLit && (
                <motion.div
                  animate={{ 
                    scale: [1, 1.2, 1],
                    opacity: [0.8, 1, 0.8],
                    y: [0, -2, 0]
                  }}
                  transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                  className="absolute -top-4 left-1/2 -translate-x-1/2 w-4 h-6 bg-orange-400 rounded-full blur-[2px]"
                />
              )}
            </div>
          ))}
        </div>

        {/* Cake Layers */}
        <div className="w-48 h-12 bg-pink-500 rounded-t-2xl shadow-lg relative z-0" />
        <div className="w-64 h-16 bg-pink-600 rounded-t-2xl shadow-lg -mt-2" />
        <div className="w-80 h-20 bg-pink-700 rounded-t-2xl shadow-lg -mt-2" />
        
        {/* Plate */}
        <div className="w-96 h-4 bg-white/20 rounded-full blur-[1px] -mt-2" />

        {candlesLit && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute -top-16 left-1/2 -translate-x-1/2 whitespace-nowrap text-neon-gold font-bold text-sm uppercase tracking-widest"
          >
            Click to blow out!
          </motion.div>
        )}
      </div>

      <p className="mt-12 text-white/50 text-sm italic">
        Make a wish...
      </p>
    </section>
  );
};
