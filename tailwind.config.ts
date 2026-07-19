import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FBF3EC",
        peach: "#FCE7DA",
        brand: {
          50: "#FEF3EC",
          100: "#FCE0CE",
          400: "#F0946A",
          500: "#E5693A", // primary terracotta/orange from the reference design
          600: "#D45A2C",
          700: "#B94A22",
        },
        ink: "#241B15",
      },
      fontFamily: {
        sans: ["system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
