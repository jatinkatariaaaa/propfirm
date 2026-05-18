import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-instrument-serif)", "Georgia", "serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      colors: {
        ink: {
          950: "#0b0f1a",
          900: "#141927",
          700: "#3a4155",
          600: "#4e5670",
          500: "#6b7280",
          400: "#9ca3af",
          300: "#d1d5db",
          50: "#f9fafb",
        },
        paper: {
          DEFAULT: "#fafaf8",
          2: "#f4f3ef",
        },
        accent: {
          DEFAULT: "#0e7c5c",
          700: "#0a5e45",
          50: "#ecfdf5",
        },
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        pulse: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
