/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        dark:   '#030712',
        card:   '#0a0f1e',
        accent: '#00d4ff',
        violet: '#7c3aed',
      },
    },
  },
  plugins: [],
}

