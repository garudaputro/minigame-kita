import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        dusk: "#241734",
        duskDeep: "#150E20",
        rose: "#E8768C",
        gold: "#F4C463",
        parchment: "#FBF1E4",
        ink: "#2A2438",
        sage: "#7C9885",
      },
      fontFamily: {
        pixel: ["var(--font-pixel)", "monospace"],
        body: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
