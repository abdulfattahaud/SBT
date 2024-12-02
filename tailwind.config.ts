import type { Config } from "tailwindcss";

export default {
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
      },
      screens: {
        xxl: "1600px",
        xl: "1500px",
        lg: "1240px",
        md: "992px",
        sm: "768px",
        xs: "400px",
        xxs: "0",
      },
    },
  },
  plugins: [],
} satisfies Config;
