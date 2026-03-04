import { motion } from 'framer-motion';
import AnimatedChart from '../components/AnimatedChart';

export default function MarketAnalyticsSection() {
  return (
    <section className="relative z-10 py-24 flex flex-col items-center bg-gradient-to-b from-transparent to-[#10101a]">
      <h2 className="text-3xl md:text-5xl font-futuristic font-bold text-center mb-12 bg-clip-text text-transparent bg-card-gradient">Market Analytics</h2>
      <div className="w-full max-w-5xl flex flex-col md:flex-row gap-10 items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="flex-1 min-w-[320px] bg-glass border border-cardBorder rounded-2xl p-8 shadow-glass backdrop-blur-lg"
        >
          <AnimatedChart />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="flex-1 min-w-[260px] flex flex-col gap-6"
        >
          <div className="bg-glass border border-cardBorder rounded-xl p-4 shadow-glass">
            <span className="text-neonCyan font-bold text-lg">BTC/USD</span>
            <p className="text-2xl font-bold mt-2">$67,420 <span className="text-green-400 ml-2">+2.3%</span></p>
          </div>
          <div className="bg-glass border border-cardBorder rounded-xl p-4 shadow-glass">
            <span className="text-neonCyan font-bold text-lg">ETH/USD</span>
            <p className="text-2xl font-bold mt-2">$3,120 <span className="text-green-400 ml-2">+1.1%</span></p>
          </div>
          <div className="bg-glass border border-cardBorder rounded-xl p-4 shadow-glass">
            <span className="text-neonCyan font-bold text-lg">AI Index</span>
            <p className="text-2xl font-bold mt-2">1,024 <span className="text-green-400 ml-2">+4.7%</span></p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
