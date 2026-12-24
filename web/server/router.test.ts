import { assert, assertEquals, assertStringIncludes } from "@std/assert";
import router from "./router.tsx";

Deno.test("GET / renders the reunion page with no client script", async () => {
  const res = await router.fetch(new Request("http://x/"));
  assertEquals(res.status, 200);
  assertStringIncludes(res.headers.get("content-type") ?? "", "text/html");
  const html = await res.text();
  assertStringIncludes(html, "<!DOCTYPE html>");
  assertStringIncludes(html, '<html lang="ja">');
  assertStringIncludes(html, "浦和高校同窓会 第51回生 (1999年卒)");
  assertStringIncludes(html, "LINEオープンチャットに参加");
  assertStringIncludes(html, "Facebookグループに参加");
  assertStringIncludes(html, 'src="/static/nagaya.jpg"');
  // Nothing on the page hydrates: the theme switch is CSS only.
  assert(!html.includes('<script type="module"'));
});

Deno.test("GET / has the theme switch with the default theme checked", async () => {
  const html = await (await router.fetch(new Request("http://x/"))).text();
  assert(/<input[^>]*value="nord"[^>]*checked/.test(html), "nord not checked");
  assert(/<input[^>]*value="eva"/.test(html));
  assert(!/<input[^>]*value="eva"[^>]*checked/.test(html), "eva checked");
});

Deno.test("GET / lists every message, newest first", async () => {
  const html = await (await router.fetch(new Request("http://x/"))).text();
  const dates = [...html.matchAll(/<time[^>]*dateTime="([^"]+)"/gi)].map((
    m,
  ) => m[1]);
  assertEquals(dates.length, 6);
  assertEquals(dates, [...dates].sort().reverse());
});

Deno.test("the chat avatars point at the static files under the deploy prefix", async () => {
  const html = await (await router.fetch(new Request("http://x/"))).text();
  assertStringIncludes(html, 'url("/static/mikami.png")');
  assertStringIncludes(html, 'url("/static/mikami-dark.jpg")');
  assert(!html.includes('url("mikami'), "relative avatar url");
});

Deno.test("there is no answers (CSV) page", async () => {
  const res = await router.fetch(new Request("http://x/answers"));
  assertEquals(res.status, 404);
  await res.body?.cancel();
});

Deno.test("static images are served", async () => {
  for (const name of ["nagaya.jpg", "mikami.png", "mikami-dark.jpg"]) {
    const res = await router.fetch(new Request(`http://x/static/${name}`));
    assertEquals(res.status, 200, name);
    await res.body?.cancel();
  }
});

Deno.test("HTML responses carry a nonce-based CSP", async () => {
  const res = await router.fetch(new Request("http://x/"));
  const policy = res.headers.get("content-security-policy") ?? "";
  assert(/'nonce-[^']+'/.test(policy), policy);
  assertStringIncludes(policy, "object-src 'none'");
  await res.body?.cancel();
});

Deno.test("non-HTML responses carry no CSP", async () => {
  const res = await router.fetch(new Request("http://x/static/app.css"));
  assertEquals(res.headers.get("content-security-policy"), null);
  await res.body?.cancel();
});
