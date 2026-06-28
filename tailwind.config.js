/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0D5C63',
          50: '#E6F0F1',
          100: '#CCE1E3',
          200: '#99C3C7',
          300: '#66A5AB',
          400: '#33878F',
          500: '#0D5C63',
          600: '#0A4A50',
          700: '#08383C',
          800: '#052528',
          900: '#031314',
        },
        accent: {
          DEFAULT: '#C9933A',
          50: '#FBF4E6',
          100: '#F7E9CD',
          200: '#EFD39B',
          300: '#E7BD68',
          400: '#DFA736',
          500: '#C9933A',
          600: '#A1762E',
          700: '#795823',
          800: '#503B17',
          900: '#281D0C',
        },
        ivory: '#FAF7F2',
        ink: '#1C1C1C',
        muted: '#6B7280',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
        label: ['"Cinzel"', 'serif'],
      },
      boxShadow: {
        soft: '0 8px 30px rgba(13, 92, 99, 0.08)',
        glow: '0 12px 40px rgba(201, 147, 58, 0.22)',
        card: '0 4px 20px rgba(28, 28, 28, 0.06)',
      },
      backgroundImage: {
        'warm-gradient': 'linear-gradient(135deg, #FAF7F2 0%, #F0E7D8 55%, #E6F0F1 100%)',
        'teal-gradient': 'linear-gradient(135deg, #0D5C63 0%, #08383C 100%)',
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-14px) rotate(2deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        floaty: 'floaty 7s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
      },
    },
  },
  plugins: [],
}
