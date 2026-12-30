/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,ts,tsx}"],
  // Touch screens keep :hover stuck after a tap, so it only applies to mice.
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      fontFamily: {
        sans: ["Geist", "Geist Fallback", "sans-serif"],
        display: [
          "Hedvig Letters Serif",
          "Hedvig Fallback",
          "Hedvig Fallback Times",
          "serif",
        ],
      },
      // The palette is defined once, in src/styles/index.css.
      colors: {
        bg: "var(--bg)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        line: "var(--line)",
      },
      spacing: { section: "var(--section)" },
      maxWidth: { page: "1312px" },
      transitionTimingFunction: { out: "var(--ease-out)" },
    },
  },
};
