export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#C6D7F0',
          mid: '#DDE9DB',
          dark: '#3E9A6C',
        },
        secondary: {
          pink: '#F8AFC3',
          yellow: '#FFD94F',
        },
        neutral: {
          white: '#FFFFFF',
          dark: '#2E473B',
          gray: '#888888',
        },
      },
    },
  },
}
