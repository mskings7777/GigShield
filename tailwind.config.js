/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--bg-primary)',
        card: 'var(--bg-card)',
        glass: 'var(--bg-glass)',
        primary: 'var(--accent-blue)',
        secondary: 'var(--accent-cyan)',
        warning: 'var(--accent-amber)',
        success: 'var(--accent-green)',
        destructive: 'var(--accent-red)',
        'text-primary': 'var(--text-primary)',
        'text-secondary': 'var(--text-secondary)',
      },
      boxShadow: {
        'glow-blue': '0 0 15px rgba(59, 130, 246, 0.5)',
        'glow-cyan': '0 0 15px rgba(6, 182, 212, 0.5)',
        'glow-amber': '0 0 15px rgba(245, 158, 11, 0.5)',
        'glow-red': '0 0 15px rgba(239, 68, 68, 0.5)',
      }
    },
  },
  plugins: [],
};
