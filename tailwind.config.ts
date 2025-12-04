import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#040916",
        surface: "#0B132B",
        accent: {
          DEFAULT: "#5BC0BE",
          soft: "#9AD7D5",
          strong: "#3A8C8A"
        },
        text: {
          DEFAULT: "#E0F1F1",
          muted: "#9BA4B4",
          inverted: "#071C26"
        }
      },
      fontFamily: {
        sans: ["'Inter'", "ui-sans-serif", "system-ui"],
        display: ["'Lexend'", "ui-sans-serif", "system-ui"]
      },
      boxShadow: {
        glow: "0 0 30px rgba(91, 192, 190, 0.25)"
      }
    }
  },
  plugins: []
};

export default config;
