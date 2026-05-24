export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
      },
      colors: {
        base: {
          950: '#060712',
          900: '#070A12',
          850: '#0A0E1B',
          800: '#0B1020',
          700: '#121A33',
        },
        glass: {
          1: 'rgba(255,255,255,0.06)',
          2: 'rgba(255,255,255,0.08)',
          3: 'rgba(255,255,255,0.12)',
        },
      },
      boxShadow: {
        glass: '0 10px 30px rgba(0,0,0,0.35)',
        glow: '0 0 0 1px rgba(255,255,255,0.06), 0 18px 50px rgba(0,0,0,0.55)',
        accent: '0 0 0 1px rgba(124,58,237,0.25), 0 20px 60px rgba(124,58,237,0.18)',
      },
      backgroundImage: {
        'app-radial':
          'radial-gradient(1200px 600px at 20% 0%, rgba(124,58,237,0.22) 0%, rgba(124,58,237,0) 55%), radial-gradient(900px 500px at 90% 10%, rgba(56,189,248,0.14) 0%, rgba(56,189,248,0) 50%), radial-gradient(700px 500px at 50% 100%, rgba(16,185,129,0.10) 0%, rgba(16,185,129,0) 55%)',
        'card-gradient':
          'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.03) 60%, rgba(255,255,255,0.02) 100%)',
        'accent-gradient': 'linear-gradient(135deg, #7C3AED 0%, #A855F7 40%, #38BDF8 100%)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.25rem',
      },
    },
  },
  plugins: [],
}
