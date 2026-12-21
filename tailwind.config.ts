import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    darkMode: ["class", '[data-theme="dark"]'],
    theme: {
        extend: {
            colors: {
                // New CSS-variable-based tokens
                bg: "var(--bg)",
                surface: "var(--surface)",
                "surface-2": "var(--surface-2)",
                border: "var(--border)",
                "text-base": "var(--text)",
                muted: "var(--muted)",
                accent: "var(--accent)",

                // Keep legacy tokens for backward compat with existing components
                "bg-primary": "#0A0A0B",
                "bg-secondary": "#111114",
                "bg-tertiary": "#17171B",
                "accent-primary": "var(--accent)",
                "accent-deep": "#2748cc",
                "accent-success": "#22c55e",
                "text-primary": "var(--text)",
                "text-secondary": "var(--muted)",
                "text-muted": "#9A9AA3",
                "text-inverse": "#ffffff",
                "border-primary": "var(--border)",
            },
            borderRadius: {
                card: "14px",
                pill: "999px",
                subcard: "10px",
                token: "6px",
            },
            boxShadow: {
                "card-primary": "var(--shadow-card)",
                "card-hover": "var(--shadow-card-hover)",
            },
            fontFamily: {
                sans: ["var(--font-inter)", "system-ui", "sans-serif"],
                display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
                mono: ["var(--font-jetbrains-mono)", "JetBrains Mono", "monospace"],
            },
            maxWidth: {
                portfolio: "1180px",
            },
            animation: {
                "orb-drift": "orb-drift 14s ease-in-out infinite",
                "pulse-dot": "pulse-dot 2s ease-in-out infinite",
                "chat-pulse": "chat-pulse 2s ease-out 1",
                "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
                float: "float 6s ease-in-out infinite",
            },
            keyframes: {
                "orb-drift": {
                    "0%, 100%": { transform: "translate(0, 0) scale(1)" },
                    "33%": { transform: "translate(20px, -30px) scale(1.03)" },
                    "66%": { transform: "translate(-15px, 20px) scale(0.97)" },
                },
                "pulse-dot": {
                    "0%, 100%": { boxShadow: "0 0 0 0 rgba(34, 197, 94, 0.6)" },
                    "50%": { boxShadow: "0 0 0 5px rgba(34, 197, 94, 0)" },
                },
                float: {
                    "0%, 100%": { transform: "translateY(0px)" },
                    "50%": { transform: "translateY(-20px)" },
                },
            },
            backdropBlur: {
                xs: "2px",
            },
        },
    },
    plugins: [],
};

export default config;
