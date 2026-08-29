/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          base: '#0A0E1A',
          surface: '#111827',
          surface2: '#1a2235',
        },
        border: {
          DEFAULT: '#1f2d45',
          subtle: '#162033',
        },
        primary: {
          DEFAULT: '#3B82F6',
          hover: '#2563EB',
          glow: 'rgba(59,130,246,0.15)',
        },
        accent: {
          DEFAULT: '#F97316',
          hover: '#EA6D0B',
          subtle: 'rgba(249,115,22,0.12)',
        },
        success: {
          DEFAULT: '#22C55E',
          subtle: 'rgba(34,197,94,0.12)',
        },
        warning: {
          DEFAULT: '#F59E0B',
          subtle: 'rgba(245,158,11,0.12)',
        },
        text: {
          primary: '#E2E8F0',
          secondary: '#94A3B8',
          muted: '#4B6481',
          data: '#60A5FA',
        },
      },
      fontFamily: {
        mono: ['"Fira Code"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
        sans: ['"Fira Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.04)',
        'card-hover': '0 4px 12px rgba(0,0,0,0.5), 0 0 0 1px rgba(59,130,246,0.2)',
        glow: '0 0 20px rgba(59,130,246,0.12)',
        'glow-accent': '0 0 20px rgba(249,115,22,0.15)',
      },
      borderRadius: {
        data: '2px',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
