# urako51

浦和高校同窓会 第51回生 (1999年卒) のサイト。Remix v3 + Deno
で書いた静的サイトで、 GitHub Pages
に配信する。[kuboon/deno-remix-tmpl](https://github.com/kuboon/deno-remix-tmpl)
の static モードから作った（テンプレの init
は済み。テンプレ本体の事情は持ち込まない）。

## 構造

- `web/client/` — ブラウザに渡るもの全て。`deno.ns` 無しで型チェックされる
  - `data.ts` — サイトの中身（タイトル、写真、お知らせ、LINE / Facebook
    のリンク、テーマ）。文面の更新はここだけ直せばよい
  - `pages/index.tsx` — トップページ（唯一のページ）
  - `layout.tsx` — `<head>` とフッター（テーマ切り替え）
  - `static/` — `app.css`（トークンとテーマ）、写真、アイコン画像、favicon
  - `tokens.ts` / `theme.ts` — `css()` mixin から使うトークン名と共有 mixin
- `web/server/` — router・asset bundler・og 画像。ビルド時にだけ動く

## テーマ

フッターのラジオボタンで `nord`（既定）と `eva`（ダーク）を切り替える。
JavaScript は使わず、`static/app.css` の
`:root:has(input[name="theme"][value="eva"]:checked)` がトークンを差し替える。
選択はページを読み直すと既定に戻る（以前の daisyUI の theme-controller
と同じ）。

## デプロイ (GitHub Pages)

`.github/workflows/pages.yml` が `mise run build`（= `deno task build`）で
`@remix-kbn/ssg` を走らせ、`web/server/router.tsx` の router を `fetch()`
でクロールして `web/dist` に静的 HTML を書き出す。クロールは `entryPoints`
（`/`、og 画像、`client/static/` の全ファイル）とそこからのリンクを辿る。 main
は Pages のルート、PR は preview サブパスにデプロイされる（`BASE_URL` から
`base` が決まる）。

ページは JavaScript を出さない（`hydrate = false`）。island を足すときは
`web/server/assets.ts` の entrypoints に `"islands/*.tsx"` を足し、ページの
`hydrate` を `true` にする。

## GitHub Actions の lockfile

`.github/workflows/actions.lock` は、ワークフローが使う
action（推移的な依存を含む）を検証済みの commit に固定する
lockfile（[GitHub の docs](https://docs.github.com/en/actions/how-tos/secure-your-work/lock-workflow-dependencies)）。
`uses:` の `@v7` のような参照を読みやすいまま残し、実行は lockfile の commit
になる。

- 生成・更新は `gh extension install github/gh-actions-lock`
  したうえでリポジトリのルートから `gh actions-lock`（認証済みの `gh`
  が要る）。ワークフローを足した・消した、`uses:` を変えたら再実行して、
  `.github/workflows/` ごと commit する。lockfile は手で編集しない。
- `.github/workflows/verify-lockfile.yml` が PR と main で
  `gh actions-lock --verify` を走らせる。lockfile が まだ無い間は何もしない。
- `.github/dependabot.yml` が action の更新を出す。lockfile
  に載っているワークフローなら、同じ PR で lockfile の対応する行も更新される。
- 制限: 別リポジトリの再利用ワークフローの呼び出し（`pages.yml` の
  `kuboon/workflows/...@main`）は lock
  されない。呼び出される側のリポジトリが自分の lockfile を持つ必要がある。

## 開発

```bash
deno task dev      # 開発サーバー起動 (http://localhost:8000)
deno task build    # GitHub Pages 用の静的サイトを web/dist へ生成
deno task test     # router のテスト
deno task check    # 型チェック + lint + fmt
```

## コーディング規約

- Deno ファースト（Web API 優先、Node.js API は必要最小限）
- TypeScript strict mode
- テストは `Deno.test()` + `@std/assert`
- 見た目は `@remix-run/component` の `css()` mixin と `web/client/tokens.ts`
  のトークンで書く（Tailwind / daisyUI は使わない）
- ブラウザへ渡るコードは `web/client/` に置き、`Deno.` を参照しない
- 追加した `import` はルートの `deno.json` にだけ書く
