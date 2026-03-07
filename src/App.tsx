import { motion, useScroll, useSpring } from "motion/react";
import { FloatingBalloons } from "./components/FloatingBalloons";
import { HeroSection } from "./components/HeroSection";
import { MemoriesSection } from "./components/MemoriesSection";
import { SurpriseSection } from "./components/SurpriseSection";
import { CakeSection } from "./components/CakeSection";
import { useRef } from "react";

export default function App() {
  const memoriesRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const scrollToMemories = () => {
    memoriesRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="relative min-h-screen bg-black selection:bg-neon-pink selection:text-white">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-neon-pink via-neon-gold to-neon-cyan z-50 origin-left"
        style={{ scaleX }}
      />

      <FloatingBalloons />

      <div className="relative z-10">
        <HeroSection onScrollToMemories={scrollToMemories} />
        
        <div ref={memoriesRef}>
          <MemoriesSection />
        </div>

        <CakeSection />
        
        <SurpriseSection />

        <footer className="py-12 text-center text-white/30 text-sm border-t border-white/5">
          <p>© 2026 • Made with ❤️ for the best friend ever</p>
        </footer>
      </div>

      {/* Global Background Noise/Texture */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-50 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </main>
  );
}
