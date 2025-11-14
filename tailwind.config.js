/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          green: '#2D5016',
          DEFAULT: '#2D5016',
        },
        secondary: {
          green: '#3D5A3C',
          DEFAULT: '#3D5A3C',
        },
        accent: {
          orange: '#E89537',
          DEFAULT: '#E89537',
        },
        success: '#10B981',
        error: '#EF4444',
        warning: '#F59E0B',
        background: '#FAFAF8',
        card: '#FFFFFF',
        text: {
          primary: '#1A1A1A',
          secondary: '#6B7280',
          tertiary: '#9CA3AF',
        },
        border: '#E5E7EB',
      },
      fontFamily: {
        cabin: ['Cabin', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
        'xxl': '32px',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out',
      }
    },
  },
  plugins: [],
}