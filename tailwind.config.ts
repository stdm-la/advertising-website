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
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "#0066FF",
          dark: "#0052CC",
          light: "#3385FF",
        },
        secondary: {
          DEFAULT: "#FF6B35",
          dark: "#E55A2B",
          light: "#FF8C66",
        },
      },
    },
  },
  plugins: [],
};
export default config;

