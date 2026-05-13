import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 0 40px rgba(34, 211, 238, 0.18)',
        orange: '0 0 40px rgba(249, 115, 22, 0.2)'
      }
    }
  },
  plugins: []
};
export default config;
