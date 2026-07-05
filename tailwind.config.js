/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: '#041B22',
        darkSecondary: '#072C35',
        primaryAccent: '#00D9FF',
        glowAccent: '#00E5FF',
        softCyan: '#22D3EE',
        textPrimary: '#FFFFFF',
        textSecondary: '#C6E7EE',
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'glow-cyan': '0 0 15px rgba(0, 217, 255, 0.35)',
        'glow-cyan-lg': '0 0 30px rgba(0, 217, 255, 0.65)',
        'glass-card': '0 8px 32px 0 rgba(0, 217, 255, 0.05)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'float 6s ease-in-out infinite',
        'float-medium': 'float 4s ease-in-out infinite',
        'float-fast': 'float 3s ease-in-out infinite',
        'glow-pulse': 'glowPulse 2.5s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-12px) rotate(1deg)' },
        },
        glowPulse: {
          '0%': { boxShadow: '0 0 5px rgba(0, 217, 255, 0.1)', borderColor: 'rgba(0, 217, 255, 0.2)' },
          '100%': { boxShadow: '0 0 20px rgba(0, 217, 255, 0.5)', borderColor: 'rgba(0, 217, 255, 0.6)' },
        }
      }
    },
  },
  plugins: [],
}
