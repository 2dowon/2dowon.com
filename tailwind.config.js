import tailwindcssAnimate from "tailwindcss-animate";

/** @type {import('tailwindcss').Config} */
const config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        "primary-blue": "#3B82F6",
        transparent: "transparent",
        tx: "var(--text-color)",
        white: "#fff",
        "gray-1": "var(--gray1)",
        "gray-2": "var(--gray2)",
        "gray-3": "var(--gray3)",
        "gray-4": "var(--gray4)",
        "gray-5": "var(--gray5)",
        "gray-6": "var(--gray6)",
        "black-4": "var(--black4)",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        border: "hsl(var(--border))",
      },
      screens: {
        pc: "600px",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [tailwindcssAnimate],
};

export default config;
