import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: "#334155",
        "primary-light": "#94A3B8",
        accent: "#EA580C",
        "bg-main": "#F8FAFC",
        "text-primary": "#0F172A",
      },
    },
  },
  plugins: [],
};
export default config;
