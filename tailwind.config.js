/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sanchara: {
          dark: "#0C0F14",
          card: "#141923",
          cardHover: "#1A2230",
          cream: "#FAF7F2",
          sand: "#F3EDE4",
          border: "#283142",
          gold: {
            DEFAULT: "#D4A373",
            light: "#E9C496",
            dark: "#B8824C",
            glow: "rgba(212, 163, 115, 0.25)"
          },
          terracotta: "#E07A5F",
          teal: "#2A9D8F",
          charcoal: "#1F2633"
        }
      },
      fontFamily: {
        display: ['"Cinzel"', '"Playfair Display"', 'Georgia', 'serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-gold': '0 0 25px rgba(212, 163, 115, 0.3)',
        'glow-gold-lg': '0 0 45px rgba(212, 163, 115, 0.45)',
        'card-soft': '0 10px 30px -10px rgba(0, 0, 0, 0.5)',
      }
    },
  },
  plugins: [],
}
