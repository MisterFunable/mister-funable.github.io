// Builds css/tailwind.css: run "make css" after using new Tailwind classes.
module.exports = {
  content: ['./*.html', './{info,inventory,posts,components}/**/*.html', './js/*.js'],
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: {
        brand: {
          gold: '#D4AF37',
          accent: '#f39c12',
          text: '#2C2C2C',
          bg: '#ffffff'
        }
      },
      fontFamily: {
        heading: ['Special Gothic Condensed One', 'sans-serif']
      }
    }
  }
};
