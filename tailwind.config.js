/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Light Design & Background Theme based on LX Logo Green
        background: "#FFFFFF", // Crisp White Background
        secondaryBg: "#F3FAF6", // Subtle Light Mint Tint
        cardBg: "#FFFFFF", // Pure White Card Background
        cardBorder: "rgba(22, 163, 74, 0.18)", // Subtle Logo Green Border
        cardBorderHover: "rgba(22, 163, 74, 0.5)",
        primary: "#16A34A", // Logo Emerald Green
        primaryHover: "#15803D", // Deeper Green on Hover
        accent: "#052E16", // Deep Forest Dark Green for Headings
        highlight: "#22C55E", // Bright Logo Green
        foreground: "#05140E", // Crisp Dark Text on White
        muted: "#4B6B5D", // Muted Sage Text for Descriptions
        darkText: "#05140E",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        heading: ["Space Grotesk", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-glow': 'radial-gradient(circle at 50% 0%, rgba(34, 197, 94, 0.12), transparent 65%)',
        'subtle-green-gradient': 'linear-gradient(to bottom, #F3FAF6, #FFFFFF)',
      },
    },
  },
  plugins: [],
}
