/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      /* Strictly 4 semantic font sizes across the app */
      fontSize: {
        meta: ['0.75rem', { lineHeight: '1rem', letterSpacing: '0.015em' }],      /* 12px */
        body: ['0.875rem', { lineHeight: '1.375rem', letterSpacing: '-0.005em' }], /* 14px */
        title: ['1.125rem', { lineHeight: '1.5rem', letterSpacing: '-0.015em' }],  /* 18px */
        display: ['2rem', { lineHeight: '2.375rem', letterSpacing: '-0.03em' }],   /* 32px */
      },
      /* 8-point spatial grid tokens */
      spacing: {
        'grid-1': '8px',
        'grid-2': '16px',
        'grid-3': '24px',
        'grid-4': '32px',
        'grid-6': '48px',
        'grid-8': '64px',
      },
      colors: {
        brand: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          500: '#0ea5e9',
          600: '#0284c7',
          900: '#0c4a6e',
        }
      }
    },
  },
  plugins: [],
}
