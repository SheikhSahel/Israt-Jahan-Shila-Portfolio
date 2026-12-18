import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#090C12",
        panel: "#111622",
        champagne: "#D4AF37",
        teal: "#2DD4BF",
      },
      fontFamily: {
        sans: ["var(--font-latin)", "var(--font-bangla)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
