export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'mist': '#E0DDD2', // yahan custom color define kiya
      },
       backgroundImage: {
        'gold-white': 'linear-gradient(to right, #A4945A, #FFFFFF)',
      },
    },
  },
  plugins: [],
}
