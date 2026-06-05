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
        gold: "#C9A84C",
        obsidian: "#0A0A0F",
        mystic: "#6B4FA0",
        ivory: "#F5F0E8",
      },
      fontFamily: {
        display: ["Cinzel", "serif"],
        body: ["Cormorant Garamond", "serif"],
        ui: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
