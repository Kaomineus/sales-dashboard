/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2563EB',
          hover: '#1D4ED8',
          soft: '#DBEAFE',
          dark: '#60A5FA',
          'dark-hover': '#3B82F6',
          'dark-soft': '#1E3A5F',
        },
        success: {
          DEFAULT: '#16A34A',
          soft: '#DCFCE7',
          dark: '#4ADE80',
          'dark-soft': '#14532D',
        },
        danger: {
          DEFAULT: '#DC2626',
          soft: '#FEE2E2',
          dark: '#F87171',
          'dark-soft': '#7F1D1D',
        },
        warning: {
          DEFAULT: '#D97706',
          soft: '#FEF3C7',
          dark: '#FBBF24',
          'dark-soft': '#78350F',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          hover: '#F1F5F9',
          dark: '#1E293B',
          'dark-hover': '#334155',
        },
        border: {
          DEFAULT: '#E2E8F0',
          dark: '#475569',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontSize: {
        'metric': ['1.75rem', { lineHeight: '1.1', fontWeight: '700' }],
        'display': ['2.25rem', { lineHeight: '1.2', fontWeight: '700' }],
        'heading-md': ['1.125rem', { lineHeight: '1.3', fontWeight: '600' }],
        'heading-lg': ['1.5rem', { lineHeight: '1.3', fontWeight: '600' }],
      },
      boxShadow: {
        'card': '0 1px 3px 0 rgb(0 0 0 / 0.06), 0 1px 2px -1px rgb(0 0 0 / 0.06)',
        'card-hover': '0 4px 12px 0 rgb(0 0 0 / 0.08), 0 2px 4px -2px rgb(0 0 0 / 0.06)',
      },
    },
  },
  plugins: [],
}
