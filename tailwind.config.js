module.exports = {
    content: [
    "./src/**/*.{js,ts,jsx,tsx,html}",
    "./pages/**/*.{js,ts,jsx,tsx,html}",
    "./components/**/*.{js,ts,jsx,tsx,html}",
    "./app/**/*.{js,ts,jsx,tsx,html}",
    "./public/index.html"
  ],
    theme: {
    extend: {
      colors: {
        synth: {
          pink:  { 300: '#ff85d7', 500: '#ff6ec7', 700: '#e60073' },
          purple:{ 300: '#c084fc', 500: '#a855f7', 700: '#7a00ff' },
          violet:{ 500: '#9333ea', 700: '#6d28d9', 900: '#2d0033' },
          cyan:  { 300: '#67e8f9', 400: '#22d3ee', 600: '#0891b2' },
          blue:  { 400: '#60a5fa', 600: '#2563eb', 800: '#1b03a3' },
          orange:{ 400: '#fb923c', 500: '#f97316', 700: '#c2410c' },
          midnight:{700: '#1e1b4b', 800: '#0f172a', 900: '#0d0221' }
        }
      }
    }
  },
  plugins: []
};

