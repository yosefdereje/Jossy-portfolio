import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./pages/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2563EB",
        background: "#0a0a0a"
      },
      container: {
        center: true,
        padding: "1.5rem"
      }
    }
  },
  plugins: []
};

export default config;