/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#6366F1",
        secondary: "#F59E0B"
      },
      fontFamily: {
        heading: ["var(--font-poppins)", "ui-sans-serif", "system-ui"],
        body: ["var(--font-open-sans)", "ui-sans-serif", "system-ui"]
      }
    }
  },
  plugins: []
};
