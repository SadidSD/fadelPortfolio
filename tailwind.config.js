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
      width: {
        ...generatePxWithSuffix(1000),
      },
    },
  },
  plugins: [],
}
