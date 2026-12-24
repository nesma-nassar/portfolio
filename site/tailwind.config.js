/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: { 950: '#050E1A', 900: '#0A1A2F', 800: '#122741', 700: '#1B3556' },
        cream: '#F8F5EE',
        sand: '#EDE6D6',
        brush: '#DCD5C3',
        line: '#D8D0BE',
        ink: '#0F1B2A',
        muted: '#5A6674',
        mist: '#A9C3DA',
        accent: '#7FA8C9',
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['Bricolage Grotesque', 'DM Sans', 'system-ui', 'sans-serif'],
        serif: ['Fraunces', 'Georgia', 'Times New Roman', 'serif'],
      },
      boxShadow: {
        hardSm: '3px 4px 0 0 #0A1A2F',
        hard: '5px 6px 0 0 #0A1A2F',
        hardLg: '7px 8px 0 0 #0A1A2F',
        deepSm: '3px 4px 0 0 #050E1A',
        deep: '5px 6px 0 0 #050E1A',
        deepLg: '7px 8px 0 0 #050E1A',
      },
      maxWidth: { shell: '1180px' },
    },
  },
  plugins: [],
};
