import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#16202a',
        muted: '#5c6875',
        paper: '#f5f7fa',
        panel: '#ffffff',
        surface: '#eef3f7',
        field: '#e7edf3',
        accent: '#1f6f8b',
        fern: '#25705f',
        saffron: '#b87818',
        berry: '#b6405f',
        line: '#d8e0e8'
      },
      boxShadow: {
        soft: '0 16px 36px rgba(22, 32, 42, 0.08)',
        panel: '0 22px 60px rgba(22, 32, 42, 0.12)'
      },
      fontFamily: {
        sans: ['Aptos', 'Segoe UI', 'system-ui', 'sans-serif'],
        display: ['Aptos Display', 'Aptos', 'Segoe UI', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
} satisfies Config;
