/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#07080F',
        surface: '#0F1120',
        surfaceAlt: '#161928',
        border: '#1E2240',
        primary: '#00BFFF',
        secondary: '#8A2BE2',
        success: '#00FF9C',
        danger: '#FF4560',
        warning: '#FFB800',
        textPrimary: '#F0F4FF',
        textSecondary: '#7B8DB0',
        textMuted: '#3D4A6B',
      },
      fontFamily: {
        heading: ['Orbitron', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        sm: '6px',
        md: '12px',
        lg: '20px',
        xl: '32px',
      },
      boxShadow: {
        blue: '0 0 20px rgba(0,191,255,0.4)',
        purple: '0 0 20px rgba(138,43,226,0.4)',
        'blue-sm': '0 0 10px rgba(0,191,255,0.25)',
        'purple-sm': '0 0 10px rgba(138,43,226,0.25)',
      },
    },
  },
  plugins: [],
}
