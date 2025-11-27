import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#C7E1D4', // Soft mint / pastel green background
          surface: '#F5FBF8', // Light surface (almost white with hint of green)
          deep: '#0D3B2E', // Deep green/teal for footer
          accent: '#D79A32', // Warm golden/tan accent
        },
        greensoul: {
          primaryDark: '#064E3B',
          primary: '#059669',
          primaryLight: '#ECFDF5',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        wider: '0.05em',
        widest: '0.1em',
      },
    },
  },
  plugins: [],
}
export default config

