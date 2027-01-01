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
        bg: "#0C0C0C",
        surface: "#121212",
        elevated: "#181818",
        ink: "#FFFFFF",
        ice: "#D7E2EA",
        steel: "#646973",
        frost: "#BBCCD7",
        plum: "#18011F",
        magenta: "#B600A8",
        royal: "#7621B0",
        ember: "#BE4C00",
        line: "rgba(215, 226, 234, 0.16)",
        "line-strong": "rgba(215, 226, 234, 0.36)",
      },
      fontFamily: {
        sans: ["var(--font-kanit)", "system-ui", "-apple-system", "sans-serif"],
        display: ["var(--font-kanit)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
