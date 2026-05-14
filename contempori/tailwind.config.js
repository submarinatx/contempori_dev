module.exports = {
  purge: [
    './source/**/*.blade.php',
    './source/**/*.md',
    './source/**/*.html'
  ],
  theme: {
    extend: {
      colors: {
        salmon: '#FC5B63',
        green: {
          '50': '#f3f6f2',
          '100': '#e0f0e1',
          '200': '#b8e7bb',
          '300': '#7ccc86',
          '400': '#35ac55',
          '500': '#249231',
          '600': '#1f7c22',
          '700': '#1c5f1d',
          '800': '#154118',
          '900': '#0f2714',
        },
        beaver: {
          '50': '#fafaf8',
          '100': '#f5f1ea',
          '200': '#e9dcd0',
          '300': '#ceb7a5',
          '400': '#ae8c76',
          '500': '#906a50',
          '600': '#744f38',
          '700': '#583b2b',
          '800': '#3b281f',
          '900': '#241914',
        },
      }
    },
    container: {
      center: true,
      padding: '2rem',
    },
    screens: {
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
    }
  },
  plugins: [],
};
