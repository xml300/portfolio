/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'Cambria', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        canvas: {
          DEFAULT: '#F7F5F0',
          elevated: '#FFFFFF',
          subtle: '#EFECE4',
        },
        ink: {
          DEFAULT: '#141413',
          muted: '#5A5853',
          faint: '#8A877F',
        },
        night: {
          DEFAULT: '#111110',
          elevated: '#191917',
          subtle: '#22211E',
        },
        accent: {
          DEFAULT: '#B84A27',
          hover: '#9E3D1E',
          dark: '#E06D46',
        },
        live: {
          DEFAULT: '#2D6A4F',
          dark: '#52B788',
        },
      },
      letterSpacing: {
        editorial: '-0.025em',
      },
    },
  },
  plugins: [],
};
