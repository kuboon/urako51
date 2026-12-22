# urako51

浦和高校同窓会 第51回生 (1999年卒) のサイト。

- 公開先: <https://urako51.kbn.one/> (GitHub Pages)
- 中身の更新は `web/client/data.ts` を編集する

Remix v3 + Deno の静的サイト
（[deno-remix-tmpl](https://github.com/kuboon/deno-remix-tmpl) の static
モード）。開発のルールは [CLAUDE.md](./CLAUDE.md) を参照。

```bash
deno task dev    # 開発サーバー
deno task build  # web/dist に静的サイトを生成
```
