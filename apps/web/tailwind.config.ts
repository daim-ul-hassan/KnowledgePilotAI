import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "hsl(var(--bg))",
        fg: "hsl(var(--fg))",
        card: "hsl(var(--card))",
        line: "hsl(var(--line))",
        accent: "hsl(var(--accent))"
      }
    }
  },
  plugins: []
};

export default config;

