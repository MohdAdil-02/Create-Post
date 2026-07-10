/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Design tokens — "darkroom contact sheet" theme
        paper: "#F6F2E9",   // light-mode background, warm darkroom paper
        ink: "#14120F",     // dark-mode background, near-black chemical tray
        charcoal: "#2A2622", // primary text on light
        mist: "#8C8577",     // muted / secondary text
        amber: {
          DEFAULT: "#D6A419", // safelight amber — primary accent
          light: "#F0C64C",
          dark: "#A67D10",
        },
        safelight: {
          DEFAULT: "#A13D2F", // darkroom red — destructive / like accent
          light: "#C4523F",
        },
        frame: {
          light: "#EAE3D3", // card surface, light mode
          dark: "#1F1C17",  // card surface, dark mode
        },
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Inter", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
      boxShadow: {
        frame: "0 1px 2px rgba(20, 18, 15, 0.06), 0 8px 24px -8px rgba(20, 18, 15, 0.18)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: 0, transform: "translateY(8px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        "flash": {
          "0%": { opacity: 0 },
          "10%": { opacity: 1 },
          "100%": { opacity: 0 },
        },
      },
      animation: {
        "fade-up": "fade-up 0.4s ease-out both",
        "flash": "flash 0.6s ease-out",
      },
    },
  },
  plugins: [],
};
