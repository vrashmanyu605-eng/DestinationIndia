/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)'],
        sans: ['var(--font-sans)'],
      },
      colors: {
        luxury: {
          deep: '#131110',
          espresso: '#211a13',
          gold: '#c5a47e',
          'gold-light': '#d4b896',
          ivory: '#f5f2ed',
          cream: '#eee9e0',
          terracotta: '#b85c38',
        },
      },
      animation: {
        meteor: "meteor 5s linear infinite",
        "meteor-effect": "meteor 5s linear infinite",
        marquee: "marquee 50s linear infinite",
        shimmer: "shimmer 3s ease-in-out infinite",
        "gentle-float": "gentleFloat 6s ease-in-out infinite",
        "fade-in": "fadeIn 0.6s ease-out forwards",
      },
      keyframes: {
        meteor: {
          "0%": { transform: "rotate(215deg) translateX(0)", opacity: 0 },
          "15%": { opacity: 1 },
          "80%": { opacity: 1 },
          "100%": {
            transform: "rotate(215deg) translateX(-1200px)",
            opacity: 0,
          },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '0%, 100%': { opacity: 0.6 },
          '50%': { opacity: 1 },
        },
        gentleFloat: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        fadeIn: {
          'from': { opacity: 0, transform: 'translateY(12px)' },
          'to': { opacity: 1, transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
