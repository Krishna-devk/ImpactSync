/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          500: '#3b82f6',
          600: '#2563EB', // The core primary color
          700: '#1d4ed8',
        },
        accent: {
          50: '#f0fdf4',
          100: '#dcfce7',
          500: '#22C55E', // The core accent color
          600: '#16a34a',
        },
        app: {
          bg: '#F9FAFB',
          text: '#111827',
          muted: '#6B7280'
        }
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        'lift': '0 10px 25px -5px rgba(0, 0, 0, 0.08)',
      }
    },
  },
  plugins: [],
}
