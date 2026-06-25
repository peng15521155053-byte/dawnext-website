import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/content/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "var(--color-ink)",
        muted: "var(--color-muted)",
        soft: "var(--color-soft)",
        surface: "var(--color-surface)",
        line: "var(--color-line)",
        brand: {
          blue: "var(--color-brand-blue)",
          blueDark: "var(--color-brand-blue-dark)",
          cyan: "var(--color-brand-cyan)",
          violet: "var(--color-brand-violet)",
          gold: "var(--color-brand-gold)"
        }
      },
      borderRadius: {
        card: "var(--radius-card)",
        panel: "var(--radius-panel)",
        hero: "var(--radius-hero)",
        pill: "var(--radius-pill)"
      },
      boxShadow: {
        card: "var(--shadow-card)",
        hover: "var(--shadow-hover)",
        nav: "var(--shadow-nav)",
        float: "var(--shadow-float)"
      },
      fontFamily: {
        sans: [
          "var(--font-sans)",
          "PingFang SC",
          "Microsoft YaHei",
          "Noto Sans SC",
          "Inter",
          "system-ui",
          "sans-serif"
        ]
      },
      maxWidth: {
        shell: "1280px",
        readable: "680px"
      },
      spacing: {
        section: "var(--space-section)",
        sectionSm: "var(--space-section-sm)"
      }
    }
  },
  plugins: []
};

export default config;
