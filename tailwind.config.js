/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        beebg:       '#181717',
        beebg_light: '#232323',
        beeblack:    '#0F0F0F',
        beetxt:      '#F6F7F9',
        beeyellow:   '#FFC80A',
      },
      fontFamily: {
        'Poppins-Black':      ['Poppins', 'sans-serif'],
        'Poppins-ExtraBold':  ['Poppins', 'sans-serif'],
        'Poppins-Bold':       ['Poppins', 'sans-serif'],
        'Poppins-SemiBold':   ['Poppins', 'sans-serif'],
        'Poppins-Medium':     ['Poppins', 'sans-serif'],
        'Poppins-Regular':    ['Poppins', 'sans-serif'],
        'Poppins-Light':      ['Poppins', 'sans-serif'],
        'Poppins-ExtraLight': ['Poppins', 'sans-serif'],
        'Poppins-Regular-500':['Poppins', 'sans-serif'],
      },
      keyframes: {
        slide: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        scrollLeftSmooth: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        scrollRightSmooth: {
          '0%':   { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
        blink: {
          '0%, 50%, 100%': { opacity: 1 },
          '25%, 75%':       { opacity: 0 },
        },
        reveal: {
          '5%':  { backgroundSize: '0% 100%' },
          '50%': { backgroundSize: '100% 100%' },
        },
      },
      animation: {
        slide:            'slide 35s linear infinite',
        scrollLeft:       'scrollLeftSmooth 40s linear infinite',
        scrollRight:      'scrollRightSmooth 40s linear infinite',
        blink:            'blink 5s infinite',
      },
    },
  },
  plugins: [],
};
