/** @type {import('tailwindcss').Config} */

// Editorial design system. Named colours (paper, ink, forest, terra, sage, stone,
// rule) are used by the redesigned sections. The legacy zinc/ice scales are CSS
// variables remapped onto the same palette in src/index.css, so the protected
// components (chat, JD matcher, project folders) adopt it without restructuring.
const scale = (prefix, steps) =>
  Object.fromEntries(steps.map((s) => [s, `rgb(var(--${prefix}-${s}) / <alpha-value>)`]));

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["'Instrument Serif'", "Georgia", "serif"],
        mono: ["'IBM Plex Mono'", "ui-monospace", "monospace"],
      },
      colors: {
        paper: "#F7F5EF",
        ink: "#20231F",
        forest: "#304C3C",
        terra: "#AD452D",
        sage: "#E3E7DC",
        stone: "#5B6057",
        rule: "#C9CBC0",
        white: "rgb(var(--white) / <alpha-value>)",
        gold: "rgb(var(--gold) / <alpha-value>)",
        accent: "rgb(var(--accent-bg) / <alpha-value>)",
        "on-accent": "rgb(var(--on-accent) / <alpha-value>)",
        zinc: scale("z", [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]),
        ice: scale("i", [50, 200, 300, 400, 500, 600]),
      },
      // Sharp, minimal corners throughout (Swiss / editorial).
      borderRadius: { sm: "1px", DEFAULT: "2px", md: "2px", lg: "2px", xl: "3px", "2xl": "4px" },
      maxWidth: { page: "1280px" },
    },
  },
  plugins: [],
};
