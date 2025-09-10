/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2563eb',
          dark: '#1e40af',
        },
        secondary: '#10b981',
        danger: '#ef4444',
        warning: '#f59e0b',
        surface: '#ffffff',
        background: '#f1f5f9',
        text: {
          DEFAULT: '#0f172a',
          secondary: '#64748b',
        },
        border: '#e2e8f0',
        'chat-bg': '#f8fafc',
      },
    },
  },
  plugins: [],
}