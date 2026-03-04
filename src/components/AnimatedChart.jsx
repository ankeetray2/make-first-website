import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

// Simple animated SVG chart with glowing lines
export default function AnimatedChart() {
  const pathRef = useRef();

  useEffect(() => {
    if (!pathRef.current) return;
    pathRef.current.style.strokeDasharray = pathRef.current.getTotalLength();
    pathRef.current.style.strokeDashoffset = pathRef.current.getTotalLength();
    setTimeout(() => {
      pathRef.current.style.transition = 'stroke-dashoffset 2s cubic-bezier(0.77,0,0.18,1)';
      pathRef.current.style.strokeDashoffset = 0;
    }, 200);
  }, []);

  return (
    <div className="w-full h-48 flex items-center justify-center">
      <svg width="100%" height="180" viewBox="0 0 400 180" fill="none">
        <defs>
          <linearGradient id="chartLine" x1="0" y1="0" x2="400" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#a259ff" />
            <stop offset="1" stopColor="#00dbff" />
          </linearGradient>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <motion.path
          ref={pathRef}
          d="M10 150 Q 60 80 120 120 T 230 90 T 390 60"
          stroke="url(#chartLine)"
          strokeWidth="5"
          fill="none"
          filter="url(#glow)"
        />
        {/* Glowing dots */}
        <circle cx="10" cy="150" r="7" fill="#a259ff" filter="url(#glow)" />
        <circle cx="120" cy="120" r="7" fill="#00dbff" filter="url(#glow)" />
        <circle cx="230" cy="90" r="7" fill="#00ffd0" filter="url(#glow)" />
        <circle cx="390" cy="60" r="7" fill="#a259ff" filter="url(#glow)" />
      </svg>
    </div>
  );
}
