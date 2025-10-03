/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
      },
      animation: {
        'pulse-delay-2000': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite 2s',
        'pulse-delay-4000': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite 4s',
      },
      keyframes: {
        'fade-in-up': {
          '0%': {
            opacity: '0',
            transform: 'translateY(30px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.6s ease-out',
        'pulse-delay-2000': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite 2s',
        'pulse-delay-4000': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite 4s',
      },
    },
  },
  plugins: [],
}
