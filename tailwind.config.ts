import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        calm: {
          50: "#f0f9f4",
          100: "#dcf0e5",
          200: "#bbe1cc",
          300: "#8ecbaa",
          400: "#5daf83",
          500: "#3d9368",
          600: "#2d7754",
          700: "#265f44",
          800: "#214c38",
          900: "#1b3f2f",
          950: "#0d231a",
        },
        warm: {
          50: "#fef7ee",
          100: "#fdedd4",
          200: "#f9d7a8",
          300: "#f5bb74",
          400: "#ef953e",
          500: "#ec7a1a",
          600: "#dd6010",
          700: "#b74810",
          800: "#923a15",
          900: "#763114",
          950: "#401708",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.3s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
}
export default config
