/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(220 91% 50%)',
        accent: 'hsl(135 72% 45%)',
        bg: 'hsl(218 15% 96%)',
        surface: 'hsl(0 0% 100%)',
        low: 'hsl(120 70% 40%)',
        medium: 'hsl(30 80% 50%)',
        high: 'hsl(0 80% 50%)',
        dark: {
          bg: 'hsl(230 30% 8%)',
          surface: 'hsl(230 20% 12%)',
          card: 'hsl(230 20% 16%)'
        }
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0,0%,0%,0.08)',
        'card-dark': '0 4px 12px hsla(0,0%,0%,0.3)',
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}