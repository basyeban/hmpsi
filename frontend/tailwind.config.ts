import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#102B68",       // Royal Navy
          primary: "#1C3E91",    // Primary Blue
          cyan: "#168ED0",       // Bright Cyan
          ice: "#EAF2FF",        // Ice Blue
          soft: "#F7F9FC",       // Soft White
          slate: "#202B3C",      // Slate Text
          white: "#FFFFFF",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        heading: ["var(--font-plus-jakarta)", "sans-serif"],
      },
      backgroundImage: {
        "diagonal-pattern": "repeating-linear-gradient(45deg, rgba(22, 142, 208, 0.05) 0px, rgba(22, 142, 208, 0.05) 2px, transparent 2px, transparent 12px)",
      },
    },
  },
  plugins: [],
};
export default config;
