/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: We point to our src folder and the app folder
  content: ['./app/**/*.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        // Define your design system colors here for consistency
        primary: '#007AFF',
        secondary: '#5856D6',
        danger: '#FF3B30',
      },
      fontFamily: {
        // Add custom fonts here if needed later
        // sans: ['Inter_400Regular'],
      },
    },
  },
  plugins: [],
};
