import type { Config } from "tailwindcss";

/* Asquared & Co. design tokens (spec §2, "Design Tokens & Palette"). */
const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#FAF8F5", // Warm Ivory, primary background
        ink: "#1A1A1A", // Dark Charcoal, primary text & headers
        slate: "#4A4A4A", // Slate Gray, body & supporting copy
        champagne: {
          DEFAULT: "#C5A059", // Muted Champagne Gold, accents, borders, CTAs, active states
          deep: "#8A6A2E", // same hue, darkened for small text on ivory (AA contrast)
          soft: "#E9DCC0", // tint for placeholders & hover fills
        },
        card: "#FFFFFF", // Pure White, cards & containers
        divider: "#E6E1DA", // Soft Greige, structural lines & table borders
        mist: "#EFEBE4", // neutral placeholder tone
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        eyebrow: "0.24em",
      },
      maxWidth: {
        edge: "1280px",
      },
    },
  },
  plugins: [],
};
export default config;
