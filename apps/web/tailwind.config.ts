import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "../../packages/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#ebfef5",
          100: "#cdfce3",
          200: "#9df8cb",
          300: "#5eefae",
          400: "#25de8d",
          500: "#03b66b",
          600: "#009456",
          700: "#007548",
          800: "#025c3b",
          900: "#064c32",
        },
        warm: {
          50: "#fffbeb",
          100: "#fef3c7",
          200: "#fde58a",
          300: "#fcd34d",
          400: "#fbbf24",
          500: "#f59e0b",
          600: "#d97706",
          700: "#b45309",
          800: "#92400e",
          900: "#78350f",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
}

export default config
