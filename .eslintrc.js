// https://docs.expo.dev/guides/using-eslint/
module.exports = {
  extends: ['expo', 'prettier'], // Add 'prettier' here
  plugins: ['prettier'],
  rules: {
    'prettier/prettier': 'error', // Shows prettier errors as ESLint errors
  },
};
