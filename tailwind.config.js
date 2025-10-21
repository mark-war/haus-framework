/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}", // scans all files in app directory
    "./src/components/**/*.{js,ts,jsx,tsx}", // scans components
  ],
  theme: {
    extend: {},
  },
  darkMode: "media", // or remove entirely
  plugins: [],
};
