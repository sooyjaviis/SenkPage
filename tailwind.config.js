/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-white': '#ffffff',
        'brand-dark': '#00171f',   // Tu azul casi negro
        'brand-deep': '#003459',   // Azul marino
        'brand-blue': '#007ea7',   // Azul medio
        'brand-light': '#00a8e8',  // Azul brillante (para botones)
      },
    },
  },
  plugins: [],
}