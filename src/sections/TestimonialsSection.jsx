import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    name: 'Sophia L.',
    text: 'Quantum Trading changed the way I invest. The 3D analytics are mind-blowing!',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
  {
    name: 'James K.',
    text: 'The futuristic UI and real-time data give me an edge in the market.',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
  {
    name: 'Ava R.',
    text: 'I love the glassmorphism cards and smooth animations. Feels premium!',
    avatar: 'https://randomuser.me/api/portraits/women/65.jpg',
  },
];

export default function TestimonialsSection() {
  const [idx, setIdx] = useState(0);

  const next = () => setIdx((i) => (i + 1) % testimonials.length);
  const prev = () => setIdx((i) => (i - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="relative z-10 py-24 flex flex-col items-center bg-transparent">
      <h2 className="text-3xl md:text-5xl font-futuristic font-bold text-center mb-12 bg-clip-text text-transparent bg-card-gradient">Testimonials</h2>
      <div className="w-full max-w-xl flex flex-col items-center">
        <div className="relative w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.5 }}
              className="bg-glass border border-cardBorder rounded-2xl p-8 flex flex-col items-center shadow-glass backdrop-blur-lg min-h-[220px]"
            >
              <img src={testimonials[idx].avatar} alt={testimonials[idx].name} className="w-16 h-16 rounded-full mb-4 border-4 border-neonPurple shadow-neon" />
              <p className="text-lg text-neonCyan text-center mb-4">"{testimonials[idx].text}"</p>
              <span className="text-neonPurple font-bold">{testimonials[idx].name}</span>
            </motion.div>
          </AnimatePresence>
          <div className="absolute top-1/2 left-0 -translate-y-1/2">
            <button onClick={prev} className="p-2 rounded-full bg-glass border border-cardBorder hover:bg-neonPurple hover:text-white transition-all">
              &#8592;
            </button>
          </div>
          <div className="absolute top-1/2 right-0 -translate-y-1/2">
            <button onClick={next} className="p-2 rounded-full bg-glass border border-cardBorder hover:bg-neonPurple hover:text-white transition-all">
              &#8594;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
