export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          100: '#1f2937',
          200: '#111827',
          300: '#0f172a',
          400: '#0a0f1b',
        },
        quantum: {
          primary: '#00d4ff',
          secondary: '#6366f1',
          accent: '#ec4899',
        }
      },
      fontFamily: {
        mono: ['IBM Plex Mono', 'monospace'],
      }
    },
  },
  plugins: [],
}
