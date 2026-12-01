/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
      },
      colors: {
        base: {
          950: '#0B0D12',
          900: '#11151D',
          800: '#151922',
          700: '#1C2130',
          600: '#232838',
        },
        border: '#292E38',
        ink: {
          primary: '#F5F5F5',
          secondary: '#A1A1AA',
          muted: '#6B7280',
          blue: '#8B9DC3',
        },
        accent: {
          DEFAULT: '#8B9DC3',
          light: '#A8BBDA',
          dim: '#5A6E8A',
        },
      },
      animation: {
        'float': 'float 8s ease-in-out infinite',
        'fade-up': 'fadeUp 0.6s ease forwards',
        'spin-slow': 'spin 25s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        fadeUp: {
          from: { opacity: 0, transform: 'translateY(16px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
