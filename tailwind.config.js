// tailwind.config.js
const generatePxWithSuffix = (max) => {
  const scale = {};
  for (let i = 1; i <= max; i += 1) {
    scale[`${i}px`] = `${i}px`;
  }
  return scale;
};

module.exports = {
  content: [
    "./public/index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        themeColor: '#2D232E', // your custom color
      },
      fontFamily: {
        montserrat: ['Montserrat', 'sans-serif'],
        roboto: ['Roboto', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
      width: {
        ...generatePxWithSuffix(1000), // custom width scale
      },
      height: {
        ...generatePxWithSuffix(1000), // optional: if you want height scale too
      },
    },
  },
  plugins: [],
};
