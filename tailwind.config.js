/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'neutral-base': '#090D16',
        'neutral-mid': '#111827',
        'neutral-card': '#1F2937',
        accent: {
          DEFAULT: '#06B6D4',
          hover: '#0891B2',
          light: 'rgba(6, 182, 212, 0.15)',
        },
        'text-primary': '#F3F4F6',
        'text-secondary': '#9CA3AF',
        'text-muted': '#6B7280',
        'border-color': 'rgba(6, 182, 212, 0.2)',
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans JP', 'sans-serif'],
      },
      borderRadius: {
        'lg': '0.5rem',
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22,1,0.36,1) forwards',
        'fade-in': 'fade-in 0.5s ease forwards',
      },
    },
  },
  plugins: [],
};