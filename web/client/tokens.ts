/**
 * The site's design tokens, as the names of the custom properties `static/app.css` defines.
 *
 * The values are not here on purpose. The two themes swap between two palettes, which only CSS can
 * do without JavaScript, so `app.css` holds one copy of every token and this file holds the names.
 *
 * Islands import from here, and only from here. `theme.ts` beside it calls `css(...)`, and a
 * `css(...)` call at module scope is not something a bundler will drop.
 */

export const color = {
  /** The page surface (daisyUI's base-100). */
  bg: "var(--bg)",
  /** A step darker, for bands (base-200). */
  bg2: "var(--bg-2)",
  /** Darker again (base-300). */
  bg3: "var(--bg-3)",
  fg: "var(--fg)",
  muted: "var(--muted)",
  accent: "var(--accent)",
  /** Text on an `accent` background. */
  onAccent: "var(--on-accent)",
  border: "var(--border)",
} as const;

export const font = {
  sans: "var(--font-sans)",
  mono: "var(--font-mono)",
} as const;

export const radius = {
  sm: "var(--radius-sm)",
  md: "var(--radius-md)",
  lg: "var(--radius-lg)",
} as const;

export const borderWidth = "var(--border-width)";

/** The chat avatar, which changes with the theme. */
export const chatIcon = "var(--chat-icon)";

/** The event card's frame — see `app.css`. */
export const card = {
  frame: "var(--card-frame)",
  border: "var(--card-border)",
  unit: "var(--card-unit)",
  corner: "var(--card-corner)",
  shadow: "var(--card-shadow)",
} as const;

/** The measure every band of the shell lines up to. */
export const contentWidth = "var(--content-width)";
