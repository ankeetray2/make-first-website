import { fontFamily } from 'tailwindcss/defaultTheme';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', ...fontFamily.sans],
        futuristic: ['Orbitron', 'Inter', 'sans-serif'],
      },
      colors: {
        neonPurple: '#a259ff',
        neonBlue: '#00dbff',
        neonCyan: '#00ffd0',
        darkBg: '#0a0a23',
        glass: 'rgba(255,255,255,0.08)',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #a259ff 0%, #00dbff 100%)',
        'card-gradient': 'linear-gradient(135deg, #00ffd0 0%, #a259ff 100%)',
      },
      boxShadow: {
        neon: '0 0 24px 4px #a259ff, 0 0 48px 8px #00dbff',
        glass: '0 4px 32px 0 rgba(0,0,0,0.25)',
      },
    },
  },
  plugins: [],
};
