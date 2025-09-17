/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: '#0ABAB5',
        secondary: '#56DFCF', 
        tertiary: '#ADEED9',
        accent: '#FFEDF3',
      },
    },
  },
  plugins: [],
};