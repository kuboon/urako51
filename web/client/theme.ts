/**
 * The `css(...)` mixins more than one module uses.
 *
 * Every rule here is a mixin from `@remix-run/component`. The server collects the mixins a page actually
 * rendered and emits them as `<style>` tags in that page's `<head>`, so each page ships its own
 * CSS and nothing else.
 *
 * What a mixin cannot do is choose its cascade layer — every one of them lands in Remix's `rmx` —
 * so the site's layer order, its document-level defaults and the token values live in
 * `static/app.css` instead. `./tokens.ts` names them.
 *
 * What belongs in this file is what more than one module uses. A style used in one place belongs
 * in that file, next to the markup it dresses.
 */

import { css } from "@remix-run/component";

import { color } from "./tokens.ts";

/** The width the page's bands line up to, centred. */
export const containerStyle = css({
  width: "100%",
  maxWidth: "64rem",
  marginInline: "auto",
  paddingInline: "1rem",
});

/** Text a link or a heading: the accent, underlined on hover. */
export const linkStyle = css({
  color: color.accent,
  textDecoration: "underline",
  textUnderlineOffset: "2px",
  "&:hover": { textDecorationThickness: "2px" },
});
