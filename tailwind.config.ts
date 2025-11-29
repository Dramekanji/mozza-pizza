import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          red: "#BF2B00",
          yellow: "#FFAD01",
        },
        secondary: {
          black: "#1E1E1E",
          white: "#FFFFFF",
        },
        accent: {
          cream: "#F5F1E8",
        },
      },
      fontFamily: {
        heading: ["var(--font-baloo)", "cursive"],
        body: ["var(--font-inter)", "sans-serif"],
        accent: ["var(--font-baloo)", "cursive"],
      },
    },
  },
  plugins: [],
};
export default config;
