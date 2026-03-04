import { motion } from 'framer-motion';

const features = [
  {
    icon: (
      <svg width="40" height="40" fill="none" viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" stroke="#a259ff" strokeWidth="3" fill="#181830" /><path d="M20 10v10l7 7" stroke="#00dbff" strokeWidth="3" strokeLinecap="round"/></svg>
    ),
    title: 'Real-Time Analytics',
    desc: 'Lightning-fast data streams and live market insights.'
  },
  {
    icon: (
      <svg width="40" height="40" fill="none" viewBox="0 0 40 40"><rect x="6" y="6" width="28" height="28" rx="8" stroke="#00dbff" strokeWidth="3" fill="#181830" /><path d="M14 20l6 6 6-12" stroke="#a259ff" strokeWidth="3" strokeLinecap="round"/></svg>
    ),
    title: 'AI-Driven Signals',
    desc: 'Harness quantum AI for smarter trading decisions.'
  },
  {
    icon: (
      <svg width="40" height="40" fill="none" viewBox="0 0 40 40"><ellipse cx="20" cy="20" rx="16" ry="10" stroke="#00ffd0" strokeWidth="3" fill="#181830" /><path d="M10 20a10 10 0 0020 0" stroke="#a259ff" strokeWidth="3"/></svg>
    ),
    title: 'Immersive 3D Visuals',
    desc: 'Trade in a visually stunning, interactive environment.'
  },
];

export default function FeaturesSection() {
  return (
    <section className="relative z-10 py-24 bg-transparent flex flex-col items-center">
      <h2 className="text-3xl md:text-5xl font-futuristic font-bold text-center mb-12 bg-clip-text text-transparent bg-card-gradient">Features</h2>
      <div className="flex flex-col md:flex-row gap-8 justify-center items-center w-full max-w-5xl">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            whileHover={{ scale: 1.06, boxShadow: '0 0 32px #00dbff' }}
            className="backdrop-blur-lg bg-glass border border-cardBorder rounded-2xl p-8 flex flex-col items-center shadow-glass transition-all cursor-pointer min-w-[260px] max-w-xs"
          >
            <div className="mb-4">{f.icon}</div>
            <h3 className="text-xl font-bold mb-2 text-neonPurple">{f.title}</h3>
            <p className="text-base text-neonCyan text-center">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
