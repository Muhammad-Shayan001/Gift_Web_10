import { motion } from "motion/react";
import { Cake as CakeIcon, Heart, Sparkles } from "lucide-react";

export const HeroSection = ({ onScrollToMemories }: { onScrollToMemories: () => void }) => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 text-center overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="z-10"
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="inline-block mb-6"
        >
          <CakeIcon className="w-16 h-16 text-neon-gold drop-shadow-[0_0_10px_rgba(255,215,0,0.8)]" />
        </motion.div>
        
        <h1 className="text-5xl md:text-8xl font-bold mb-4 tracking-tighter bg-gradient-to-r from-neon-pink via-white to-neon-cyan bg-clip-text text-transparent">
          Happy Birthday,<br />My Best Friend! 🎉
        </h1>
        
        <p className="text-xl md:text-2xl text-white/70 max-w-2xl mx-auto mb-12 font-light">
          Thanks for being awesome every single day. Today is all about celebrating YOU.
        </p>

        <div className="flex flex-wrap justify-center gap-6">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onScrollToMemories}
            className="glass px-8 py-4 rounded-full flex items-center gap-2 hover:bg-white/20 transition-all group"
          >
            <Sparkles className="w-5 h-5 text-neon-cyan group-hover:rotate-12 transition-transform" />
            View Our Fun Memories
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-black px-8 py-4 rounded-full font-semibold flex items-center gap-2 hover:bg-neon-gold transition-all"
          >
            <Heart className="w-5 h-5 text-red-500" />
            Open Birthday Surprise
          </motion.button>
        </div>
      </motion.div>

      {/* Background Glows */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-neon-pink/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-neon-cyan/20 rounded-full blur-[120px] pointer-events-none" />
    </section>
  );
};
