import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand & background tokens
        "bg-midnight": "#131e35",
        "brand-emerald": "#10B981",
        "brand-sky": "#3B82F6",
        "alert-saffron": "#F59E0B",
        "critical-coral": "#FB7185",
        "surface-cloud": "#F8FAFC",
        "surface-mist": "#E2E8F0",
        // Shadcn/UI compatible tokens
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          "1": "hsl(var(--chart-1))",
          "2": "hsl(var(--chart-2))",
          "3": "hsl(var(--chart-3))",
          "4": "hsl(var(--chart-4))",
          "5": "hsl(var(--chart-5))",
        },
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
        sans: ["Inter", "sans-serif"],
      },
      fontSize: {
        "2xs": ["12px", { lineHeight: "16px" }],
        xs: ["14px", { lineHeight: "20px" }],
        sm: ["16px", { lineHeight: "24px" }],
        md: ["20px", { lineHeight: "28px" }],
        lg: ["28px", { lineHeight: "36px" }],
        xl: ["40px", { lineHeight: "48px" }],
        "2xl": ["56px", { lineHeight: "64px" }],
      },
      borderRadius: {
        card: "24px",
        "card-sm": "16px",
        "card-lg": "28px",
        btn: "12px",
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      spacing: {
        "18": "72px",
        "22": "88px",
      },
      boxShadow: {
        glass: "0 4px 24px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.08)",
        "glass-light": "0 4px 24px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.6)",
        "card-hover": "0 12px 40px rgba(0,0,0,0.28)",
        glow: "0 0 24px rgba(16,185,129,0.3)",
        "glow-blue": "0 0 24px rgba(59,130,246,0.3)",
        "glow-coral": "0 0 24px rgba(251,113,133,0.3)",
      },
      backdropBlur: {
        glass: "20px",
      },
      animation: {
        "civic-pulse": "civicPulse 3s ease-in-out infinite",
        "pulse-slow": "pulse 3s ease-in-out infinite",
        "pulse-ring": "pulseRing 2s ease-out infinite",
        "count-up": "countUp 0.6s ease-out forwards",
        "slide-in-right": "slideInRight 0.3s ease-out",
        "fade-up": "fadeUp 0.4s ease-out",
        "shimmer": "shimmer 1.5s infinite linear",
        "draw-line": "drawLine 1.5s ease-out forwards",
        "bounce-drop": "bounceDrop 0.6s cubic-bezier(0.36,0.07,0.19,0.97) both",
        "float": "float 6s ease-in-out infinite",
        "spin-slow": "spin 8s linear infinite",
        "gradient-sheen": "gradientSheen 0.4s ease-out",
        "scale-in": "scaleIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
        "confetti-fall": "confettiFall 1s ease-out forwards",
        "ticker-scroll": "tickerScroll 30s linear infinite",
      },
      keyframes: {
        civicPulse: {
          "0%, 100%": { opacity: "0.3", transform: "scaleY(1)" },
          "50%": { opacity: "0.6", transform: "scaleY(1.1)" },
        },
        pulseRing: {
          "0%": { transform: "scale(1)", opacity: "0.8" },
          "100%": { transform: "scale(1.5)", opacity: "0" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(16px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        drawLine: {
          "0%": { strokeDashoffset: "1000" },
          "100%": { strokeDashoffset: "0" },
        },
        bounceDrop: {
          "0%": { transform: "translateY(-20px)", opacity: "0" },
          "60%": { transform: "translateY(4px)", opacity: "1" },
          "80%": { transform: "translateY(-2px)" },
          "100%": { transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        scaleIn: {
          "0%": { transform: "scale(0)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        confettiFall: {
          "0%": { transform: "translateY(-10px) rotate(0deg)", opacity: "1" },
          "100%": { transform: "translateY(100px) rotate(360deg)", opacity: "0" },
        },
        tickerScroll: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        gradientSheen: {
          "0%": { backgroundPosition: "200% center" },
          "100%": { backgroundPosition: "-200% center" },
        },
      },
      backgroundImage: {
        "civic-gradient": "linear-gradient(135deg, #131e35 0%, #0f1f3d 50%, #131e35 100%)",
        "emerald-gradient": "linear-gradient(135deg, #10B981, #059669)",
        "sky-gradient": "linear-gradient(135deg, #3B82F6, #2563EB)",
        "saffron-gradient": "linear-gradient(135deg, #F59E0B, #D97706)",
        "coral-gradient": "linear-gradient(135deg, #FB7185, #F43F5E)",
        "shimmer-dark": "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.06) 50%, rgba(255,255,255,0) 100%)",
        "shimmer-light": "linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.04) 50%, rgba(0,0,0,0) 100%)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
