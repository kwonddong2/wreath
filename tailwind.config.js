/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#122033",
        mist: "#eef4fb",
        panel: "#f8fbff",
        line: "#dbe6f2",
        accent: "#1d4ed8",
        emerald: "#0f766e",
        amber: "#d97706",
        berry: "#7c3aed",
      },
      boxShadow: {
        soft: "0 18px 45px rgba(18, 32, 51, 0.08)",
        panel: "0 8px 24px rgba(18, 32, 51, 0.06)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
  plugins: [],
};
