import { motion } from 'framer-motion';

const steps = [
  {
    title: 'Sign Up Instantly',
    desc: 'Create your account in seconds and access the platform securely.',
    icon: (
      <svg width="32" height="32" fill="none" viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" stroke="#a259ff" strokeWidth="3" fill="#181830" /><path d="M10 16l4 4 8-8" stroke="#00dbff" strokeWidth="3" strokeLinecap="round"/></svg>
    ),
  },
  {
    title: 'Fund & Analyze',
    desc: 'Deposit funds and explore real-time analytics and AI signals.',
    icon: (
      <svg width="32" height="32" fill="none" viewBox="0 0 32 32"><rect x="4" y="4" width="24" height="24" rx="6" stroke="#00dbff" strokeWidth="3" fill="#181830" /><path d="M10 16h12" stroke="#a259ff" strokeWidth="3"/></svg>
    ),
  },
  {
    title: 'Trade & Profit',
    desc: 'Execute trades with a single tap and watch your portfolio grow.',
    icon: (
      <svg width="32" height="32" fill="none" viewBox="0 0 32 32"><ellipse cx="16" cy="16" rx="12" ry="7" stroke="#00ffd0" strokeWidth="3" fill="#181830" /><path d="M10 16a6 6 0 0012 0" stroke="#a259ff" strokeWidth="3"/></svg>
    ),
  },
];

export default function HowItWorksSection() {
  return (
    <section className="relative z-10 py-24 flex flex-col items-center bg-transparent">
      <h2 className="text-3xl md:text-5xl font-futuristic font-bold text-center mb-12 bg-clip-text text-transparent bg-card-gradient">How It Works</h2>
      <div className="flex flex-col md:flex-row gap-8 justify-center items-center w-full max-w-5xl">
        {steps.map((step, i) => (
          <motion.div
            key={step.title}
            whileHover={{ rotateY: 8, scale: 1.04, boxShadow: '0 0 32px #a259ff' }}
            className="bg-glass border border-cardBorder rounded-2xl p-8 flex flex-col items-center shadow-glass transition-all cursor-pointer min-w-[220px] max-w-xs backdrop-blur-lg"
            style={{ perspective: 800 }}
          >
            <div className="mb-4">{step.icon}</div>
            <h3 className="text-lg font-bold mb-2 text-neonPurple">{step.title}</h3>
            <p className="text-base text-neonCyan text-center">{step.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
