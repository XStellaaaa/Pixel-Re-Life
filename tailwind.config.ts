import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'paper': '#FDF6E3',
        'grass': '#5D8F4E',
        'wood': '#8B4513',
        'dark': '#2C3E50',
        'alert': '#E74C3C',
      },
      fontFamily: {
        'pixel': ['"Press Start 2P"', 'cursive'],
        'dot': ['"DotGothic16"', 'sans-serif'],
      },
      backgroundImage: {
        'pixel-border': 'url("/assets/borders/pixel-border.png")',
      },
    },
  },
  plugins: [],
};
export default config;
