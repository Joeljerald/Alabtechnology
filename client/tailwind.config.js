/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#4F46E5',
          hover: '#4338CA',
          deep: '#3730A3',
          soft: '#EEF2FF',
        },
        accent: {
          violet: '#7C3AED',
        },
        surface: '#FFFFFF',
        canvas: '#F7F8FC',
        ink: '#101828',
        secondary: '#475467',
        muted: '#667085',
        border: '#E4E7EC',
        success: '#16A34A',
        warning: '#D97706',
        danger: '#DC2626',
      },
      borderRadius: {
        control: '0.6875rem',
        card: '1rem',
        panel: '1.375rem',
      },
      boxShadow: {
        'tv-xs': '0 1px 2px rgba(16, 24, 40, 0.05)',
        'tv-card': '0 1px 3px rgba(16, 24, 40, 0.06), 0 8px 24px -8px rgba(16, 24, 40, 0.06)',
        'tv-elevated': '0 4px 12px -2px rgba(16, 24, 40, 0.07), 0 18px 40px -12px rgba(79, 70, 229, 0.14)',
        'tv-modal': '0 24px 64px -16px rgba(16, 24, 40, 0.24), 0 4px 16px -4px rgba(16, 24, 40, 0.08)',
      },
    },
  },
  plugins: [],
};
