import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { motion } from 'framer-motion';
import FloatingShapes from '../components/FloatingShapes';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden bg-gradient-to-br from-darkBg to-[#181830]">
      {/* 3D Animated Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
          <Suspense fallback={null}>
            <FloatingShapes />
          </Suspense>
        </Canvas>
      </div>
      {/* Overlay Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full pt-32 pb-24">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-7xl font-futuristic font-bold text-center bg-clip-text text-transparent bg-hero-gradient drop-shadow-[0_0_32px_#a259ff]"
        >
          Next Generation <br /> Quantum Trading
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-6 text-lg md:text-2xl text-neonCyan max-w-2xl text-center"
        >
          Experience the future of trading with real-time analytics, AI-driven insights, and immersive 3D visualizations.
        </motion.p>
        <div className="mt-10 flex gap-6">
          <motion.button
            whileHover={{ scale: 1.08, boxShadow: '0 0 24px #00dbff' }}
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-neonPurple to-neonBlue text-white font-bold shadow-neon text-lg backdrop-blur-md border border-cardBorder hover:shadow-lg transition-all"
          >
            Start Trading
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.08, boxShadow: '0 0 24px #a259ff' }}
            className="px-8 py-3 rounded-xl bg-glass text-neonPurple font-bold border border-cardBorder hover:shadow-neon transition-all"
          >
            Learn More
          </motion.button>
        </div>
      </div>
    </section>
  );
}
