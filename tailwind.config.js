/** @type {import('tailwindcss').Config} */
module.exports = {

  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
     colors: {
        'ui-dark': '#1A2E44',    // Bleu nuit (boutons, titres)
        'ui-gray-light': '#F5F7F9', // Fond des inputs
        'ui-text-muted': '#6B7280', // Texte secondaire
        'ui-accent': '#A2C2D8',     // Cercles décoratifs
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'], // Proche du style de l'image
      },
    },
  },


}