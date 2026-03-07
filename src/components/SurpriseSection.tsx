import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import confetti from "canvas-confetti";
import { Gift, PartyPopper } from "lucide-react";

export const SurpriseSection = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    setIsOpen(true);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#ff00ff", "#00ffff", "#ffd700"]
    });
  };

  return (
    <section className="py-24 px-4 text-center">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            key="closed"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.2, opacity: 0 }}
            className="flex flex-col items-center"
          >
            <motion.div
              animate={{ 
                rotate: [0, -5, 5, -5, 5, 0],
                y: [0, -10, 0]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mb-8 cursor-pointer"
              onClick={handleOpen}
            >
              <Gift className="w-32 h-32 text-neon-pink drop-shadow-[0_0_20px_rgba(255,0,255,0.5)]" />
            </motion.div>
            <h2 className="text-3xl font-bold mb-6">Ready for your surprise?</h2>
            <button
              onClick={handleOpen}
              className="bg-gradient-to-r from-neon-pink to-neon-cyan px-10 py-4 rounded-full font-bold text-lg hover:shadow-[0_0_30px_rgba(0,255,255,0.4)] transition-all"
            >
              Click to Open!
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="open"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="glass max-w-2xl mx-auto p-12 rounded-[3rem] relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-neon-pink via-neon-gold to-neon-cyan" />
            <PartyPopper className="w-16 h-16 text-neon-gold mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-bold mb-6 italic">You are the best friend ever! ❤️</h2>
            <p className="text-xl text-white/80 leading-relaxed font-light">
              May your year be filled with as much joy, laughter, and magic as you bring into my life. 
              Let's make more memories together!
            </p>
            
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-10 flex justify-center gap-4"
            >
              <span className="text-4xl">🎂</span>
              <span className="text-4xl">🎈</span>
              <span className="text-4xl">✨</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
