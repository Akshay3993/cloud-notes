/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        pastelPink: '#ffd1dc',
        pastelPurple: '#c7ceea',
        pastelBlue: '#cceafc',
        pastelGreen: '#c9f9d9',
        pastelYellow: '#fff5ba',
      },
    },
  },
  plugins: [],
};


