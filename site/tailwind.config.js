/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: { 950: '#050E1A', 900: '#0A1A2F', 800: '#122741', 700: '#1B3556' },
        cream: '#F8F5EE',
        sand: '#EFEADF',
        line: '#DDD6C7',
        ink: '#0F1B2A',
        muted: '#5E6A78',
        mist: '#A9C3DA',
        accent: '#7FA8C9',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['Newsreader', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      maxWidth: { shell: '1120px' },
      letterSpacing: { kicker: '0.16em' },
    },
  },
  plugins: [],
};
