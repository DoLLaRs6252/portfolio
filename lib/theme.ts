/**
 * Theme configuration and color constants
 * Uses CSS variables defined in globals.css
 */

export const theme = {
  // Primary Colors
  colors: {
    background: "var(--background)",
    foreground: "var(--foreground)",
    accent: "var(--accent)",
    accentLight: "var(--accent-light)",
    accentDark: "var(--accent-dark)",
    secondary: "var(--secondary)",
    secondaryLight: "var(--secondary-light)",
    secondaryMuted: "var(--secondary-muted)",
  },

  // Text Colors
  text: {
    primary: "var(--text-primary)",
    secondary: "var(--text-secondary)",
    muted: "var(--text-muted)",
    light: "var(--text-light)",
  },

  // Border Colors
  border: {
    default: "var(--border-default)",
    muted: "var(--border-muted)",
    accent: "var(--border-accent)",
  },

  // Background Variants
  bg: {
    hover: "var(--bg-hover)",
    active: "var(--bg-active)",
    subtle: "var(--bg-subtle)",
  },
} as const;

/**
 * Tailwind color mappings
 * Use these class names in your components
 */
export const themeClasses = {
  // Text
  textPrimary: "text-foreground",
  textSecondary: "text-text-secondary",
  textMuted: "text-text-muted",
  textLight: "text-text-light",

  // Background
  bgPrimary: "bg-background",
  bgHover: "hover:bg-bg-hover",
  bgActive: "active:bg-bg-active",

  // Border
  borderDefault: "border-border-default",
  borderMuted: "border-border-muted",
  borderAccent: "border-accent",

  // Accent
  accent: "text-accent",
  accentBg: "bg-accent",
} as const;
