/**
 * The app, wired by hand.
 *
 * Route definitions live in `client/routes.ts` and this file maps them to what answers them — the
 * shape a Remix app has. `router.map(routes, controller)` is the whole of the mapping, and a
 * controller has to name an action for every route in the map it owns: leave one out and the
 * router throws while it is being built, rather than answering a route with nothing.
 *
 * What is exported is a plain `@remix-run/fetch-router` router, used two ways:
 *
 * - **Locally** `deno serve router.tsx` answers the pages live. This is also what the tests run
 *   against.
 * - **GitHub Pages** is `@remix-kbn/ssg` crawling this same object with `fetch()` and writing each
 *   response to disk. It starts from `entryPoints` and follows links.
 */

import {
  createController,
  createRouter,
  type RouterContext,
} from "@remix-run/fetch-router";
import { render } from "@remix-run/render-middleware";
import { createFileTree, githubPages } from "@remix-kbn/ssg/site";
import type { FileServerBehavior } from "@remix-kbn/ssg/site";

import { assets, assetsPath } from "./assets.ts";
import { contentSecurityPolicy, nonceOf } from "./csp.ts";
import { clientRuntime } from "./runtime.ts";
import { ogImage, ogPaths, serveOgImage } from "./og/mod.ts";
import { base } from "../client/base.ts";
import { Layout, type PageModule } from "../client/layout.tsx";
import { routes } from "../client/routes.ts";

import * as Home from "../client/pages/index.tsx";

/** Deploy path prefix. The build strips it back off when writing, so output lands at the root. */
export { base };

/** Where the static build deploys. The build writes the file this rule would serve. */
export const fileServer: FileServerBehavior = githubPages();

/**
 * Renders a page module into the shell.
 *
 * The route comes in alongside the module because the page's own path is what its social card is
 * registered under — the card is drawn from the same `title` and `description` the `<head>` gets.
 */
function pageAction(route: { href(): string }, page: PageModule) {
  const image = ogImage(route.href(), page);
  const Page = page.default;

  return (context: AppContext): Response =>
    context.render(
      <Layout
        nonce={nonceOf(context)}
        title={page.title}
        description={page.description}
        image={image}
        viewport={page.viewport}
        bare={page.bare}
        script={page.hydrate ? clientRuntime : null}
      >
        <Page />
      </Layout>,
    );
}

/** The files under `client/static/`, served verbatim at their own names. */
const staticFiles = await createFileTree({
  rootDir: `${import.meta.dirname}/../client/static`,
  basePath: `${base}/static`,
  cacheControl: "public, max-age=3600",
});

/**
 * `contentSecurityPolicy` is the CSP (`csp.ts`). `render({ assets })` puts `context.render(node)`
 * on every request.
 */
const router = createRouter({
  middleware: [
    contentSecurityPolicy,
    render({ assets }),
  ],
});

/** The request context those middlewares produce — `context.render`, in practice. */
export type AppContext = RouterContext<typeof router>;

declare module "@remix-run/fetch-router" {
  interface RouterTypes {
    context: AppContext;
  }
}

/** The pages. */
const top = createController(routes, {
  actions: {
    home: pageAction(routes.home, Home),
  },
});

router.map(routes, top);

router.get(`${base}/static/*path`, ({ request }) => staticFiles.fetch(request));
router.get(`${assetsPath}/*path`, ({ request }) => assets.fetch(request));
router.get(`${base}/og/*path`, ({ request }) => serveOgImage(request));

/**
 * Every file under `client/static/`, as a prefix-free path.
 *
 * The crawl follows links in HTML, not `url()` in CSS, so the chat avatars that only `app.css`
 * names would be left out. Listing the directory covers them, and any file added later.
 */
const staticPaths: string[] = [];
for await (
  const entry of Deno.readDir(new URL("../client/static/", import.meta.url))
) {
  if (entry.isFile) staticPaths.push(`/static/${entry.name}`);
}
staticPaths.sort();

/**
 * Where the static crawl starts.
 *
 * Pages are reached by following links from `/`. The exceptions are the social cards (nothing
 * links to an `og:image`; it is an absolute URL meant for someone else's server) and the static
 * files above.
 */
export const entryPoints: readonly string[] = [
  "/",
  ...ogPaths(),
  ...staticPaths,
];

export default router;
