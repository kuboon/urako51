import { css, type Handle } from "@remix-run/component";

import data from "../data.ts";
import { containerStyle, linkStyle } from "../theme.ts";
import { base } from "../base.ts";
import { borderWidth, card, color, radius } from "../tokens.ts";

export const title = data.title;
export const description = data.description;

/** Nothing on this page is interactive: the theme switch is CSS. */
export const hydrate = false;

export default function Home(_handle: Handle) {
  return () => (
    <div mix={pageStyle}>
      {/* Hero */}
      <section mix={heroStyle}>
        <div mix={heroInnerStyle}>
          <h1 mix={heroTitleStyle}>
            {data.subjects[0]}
            <span mix={nowrapStyle}>{data.subjects[1]}</span>
          </h1>
          <p mix={heroSubStyle}>{data.subjects[2]}</p>
          <div mix={cardStyle}>
            <div mix={cardBodyStyle}>
              <p mix={cardDateStyle}>2025年11月23日</p>
              <a
                href="https://www.hotel-brillante.com/access"
                mix={linkStyle}
              >
                @ホテルブリランテ武蔵野
              </a>
              <p>ちょうど100名が参加し、盛況のうちに終了しました。</p>
            </div>
          </div>
        </div>
      </section>

      {/* Image gallery */}
      <div mix={galleryStyle}>
        {data.photos.map((photo) => (
          <img
            key={photo.alt}
            src={`${base}/static/${photo.src}`}
            alt={photo.alt}
            mix={galleryImageStyle}
          />
        ))}
      </div>

      {/* Community links */}
      <div mix={[containerStyle, linksStyle]}>
        <a href={data.links.line.href} mix={outlineButtonStyle}>
          <LineIcon size={24} />
          LINEオープンチャットに参加
        </a>
        <a href={data.links.facebook.href} mix={outlineButtonStyle}>
          <FacebookIcon size={24} />
          Facebookグループに参加
        </a>
      </div>

      {/* Messages */}
      <section mix={[containerStyle, chatSectionStyle]}>
        {data.messages.map((message) => (
          <article key={message.date} mix={chatStyle}>
            <div mix={avatarStyle} aria-hidden="true" />
            <time mix={chatHeaderStyle} dateTime={message.date}>
              {message.date}
            </time>
            <p mix={bubbleStyle}>{message.text}</p>
          </article>
        ))}
      </section>
    </div>
  );
}

function FacebookIcon(handle: Handle<{ size: number }>) {
  return () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={handle.props.size}
      height={handle.props.size}
      fill="currentColor"
      viewBox="0 0 16 16"
      aria-hidden="true"
    >
      <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951" />
    </svg>
  );
}

function LineIcon(handle: Handle<{ size: number }>) {
  return () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={handle.props.size}
      height={handle.props.size}
      fill="currentColor"
      viewBox="0 0 16 16"
      aria-hidden="true"
    >
      <path d="M8 0c4.411 0 8 2.912 8 6.492 0 1.433-.555 2.723-1.715 3.994-1.678 1.932-5.431 4.285-6.285 4.645-.83.35-.734-.197-.696-.413l.003-.018.114-.685c.027-.204.055-.521-.026-.723-.09-.223-.444-.339-.704-.395C2.846 12.39 0 9.701 0 6.492 0 2.912 3.59 0 8 0M5.022 7.686H3.497V4.918a.156.156 0 0 0-.155-.156H2.78a.156.156 0 0 0-.156.156v3.486c0 .041.017.08.044.107v.001l.002.002.002.002a.15.15 0 0 0 .108.043h2.242c.086 0 .155-.07.155-.156v-.56a.156.156 0 0 0-.155-.157m.791-2.924a.156.156 0 0 0-.156.156v3.486c0 .086.07.155.156.155h.562c.086 0 .155-.07.155-.155V4.918a.156.156 0 0 0-.155-.156zm3.863 0a.156.156 0 0 0-.156.156v2.07L7.923 4.832l-.013-.015v-.001l-.01-.01-.003-.003-.011-.009h-.001L7.88 4.79l-.003-.002-.005-.003-.008-.005h-.002l-.003-.002-.01-.004-.004-.002-.01-.003h-.002l-.003-.001-.009-.002h-.006l-.003-.001h-.004l-.002-.001h-.574a.156.156 0 0 0-.156.155v3.486c0 .086.07.155.156.155h.56c.087 0 .157-.07.157-.155v-2.07l1.6 2.16a.2.2 0 0 0 .039.038l.001.001.01.006.004.002.008.004.007.003.005.002.01.003h.003a.2.2 0 0 0 .04.006h.56c.087 0 .157-.07.157-.155V4.918a.156.156 0 0 0-.156-.156zm3.815.717v-.56a.156.156 0 0 0-.155-.157h-2.242a.16.16 0 0 0-.108.044h-.001l-.001.002-.002.003a.16.16 0 0 0-.044.107v3.486c0 .041.017.08.044.107l.002.003.002.002a.16.16 0 0 0 .108.043h2.242c.086 0 .155-.07.155-.156v-.56a.156.156 0 0 0-.155-.157H11.81v-.589h1.525c.086 0 .155-.07.155-.156v-.56a.156.156 0 0 0-.155-.157H11.81v-.589h1.525c.086 0 .155-.07.155-.156Z" />
    </svg>
  );
}

// --- styles -----------------------------------------------------------------

const pageStyle = css({ minHeight: "100vh", background: color.bg3 });

const heroStyle = css({
  display: "grid",
  placeItems: "center",
  minHeight: "50vh",
  padding: "3rem 1rem",
  background: color.bg2,
  textAlign: "center",
});

const heroInnerStyle = css({ maxWidth: "48rem" });

const heroTitleStyle = css({
  fontSize: "clamp(2.25rem, 7vw, 3rem)",
  fontWeight: 700,
  lineHeight: 1.2,
  marginBottom: "2rem",
});

const nowrapStyle = css({ whiteSpace: "nowrap" });

const heroSubStyle = css({
  fontSize: "1.5rem",
  marginBlock: "0 1rem",
});

/**
 * The event card. In `nord` a raised box; in `eva` a striped frame with a notched corner and a
 * band of stripes along the bottom. The difference is all in the `--card-*` tokens (`app.css`).
 */
const cardStyle = css({
  position: "relative",
  overflow: "hidden",
  borderRadius: radius.lg,
  border: `${borderWidth} solid ${card.border}`,
  background: card.frame,
  boxShadow: card.shadow,
  "&::after": {
    content: '""',
    display: card.corner,
    position: "absolute",
    inset: 0,
    background:
      `linear-gradient(to bottom left, ${color.bg} calc(50% - ${borderWidth}), ${color.accent} calc(50% - ${borderWidth}), ${color.accent} 50%, transparent 50%)`,
    backgroundSize: `${card.unit} ${card.unit}`,
    backgroundPosition: "top right",
    backgroundRepeat: "no-repeat",
  },
});

const cardBodyStyle = css({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "0.5rem",
  padding: "2rem",
  marginBottom: card.unit,
  background: color.bg,
  "& p": { margin: 0 },
});

const cardDateStyle = css({ fontSize: "1.125rem", fontWeight: 700 });

const galleryStyle = css({
  display: "flex",
  justifyContent: "safe center",
  overflowX: "auto",
  scrollSnapType: "x mandatory",
});

const galleryImageStyle = css({
  flex: "none",
  height: "30vmax",
  objectFit: "cover",
  scrollSnapAlign: "center",
});

const linksStyle = css({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: "2rem",
  paddingBlock: "4rem",
  "@media (min-width: 768px)": { flexDirection: "row" },
});

const outlineButtonStyle = css({
  display: "inline-flex",
  alignItems: "center",
  gap: "0.5rem",
  padding: "0.9rem 1.5rem",
  border: `${borderWidth} solid ${color.accent}`,
  borderRadius: radius.md,
  color: color.accent,
  fontSize: "1.125rem",
  fontWeight: 600,
  textDecoration: "none",
  transition: "background 120ms ease, color 120ms ease",
  "&:hover": { background: color.accent, color: color.onAccent },
});

const chatSectionStyle = css({
  display: "flex",
  flexDirection: "column",
  gap: "2rem",
  paddingBlock: "4rem",
  background: color.bg,
});

const chatStyle = css({
  display: "grid",
  gridTemplateColumns: "3rem 1fr",
  columnGap: "0.75rem",
  alignItems: "end",
});

/**
 * The poster's avatar, which changes with the theme.
 *
 * The URLs are written here with the deploy prefix rather than as tokens in `app.css`: a `url()`
 * inside a custom property resolves against the stylesheet that *uses* it, and this mixin is a
 * `<style>` in the page, so `url("mikami.png")` from `app.css` would load `/mikami.png` and 404.
 */
const avatarStyle = css({
  gridRow: "1 / span 2",
  width: "3rem",
  height: "3rem",
  borderRadius: "50%",
  backgroundImage: `url("${base}/static/mikami.png")`,
  backgroundSize: "cover",
  ':root:has(input[name="theme"][value="eva"]:checked) &': {
    backgroundImage: `url("${base}/static/mikami-dark.jpg")`,
  },
});

const chatHeaderStyle = css({ fontSize: "0.875rem", color: color.muted });

const bubbleStyle = css({
  justifySelf: "start",
  margin: 0,
  padding: "0.6rem 1rem",
  borderRadius: "1rem",
  borderEndStartRadius: 0,
  background: color.bg3,
  color: color.fg,
  whiteSpace: "pre-line",
});
