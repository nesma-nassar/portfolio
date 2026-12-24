/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Deep plum, lavender paper and a warm apricot accent.
        plum: { 950: '#1B0F2E', 900: '#3E2562', 800: '#4A2D74', 700: '#5C3A86' },
        paper: '#F7F4FC',
        lilac: '#EDE7F7',
        brush: '#D9D2E2',
        line: '#DCD5E8',
        ink: '#1E1433',
        muted: '#6B5E86',
        apricot: '#FF8A5C',
        accent: '#C9B8E4',
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['Bricolage Grotesque', 'DM Sans', 'system-ui', 'sans-serif'],
        serif: ['Fraunces', 'Georgia', 'Times New Roman', 'serif'],
      },
      boxShadow: {
        hardSm: '3px 4px 0 0 #1E1433',
        hard: '5px 6px 0 0 #1E1433',
        hardLg: '7px 8px 0 0 #1E1433',
        deepSm: '3px 4px 0 0 #1B0F2E',
        deep: '5px 6px 0 0 #1B0F2E',
        deepLg: '7px 8px 0 0 #1B0F2E',
      },
      maxWidth: { shell: '1180px' },
    },
  },
  plugins: [],
};
