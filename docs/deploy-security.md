# 配信時のセキュリティ設定（推奨メモ・r4）

このサイトは静的ファイルだけで動きます（外部の CDN・API・送信先なし）。配信先は未定です（2026-12-13 時点・未確認）。
配信先が決まったら、次の応答ヘッダーを設定してください。

## 1. 応答ヘッダー（推奨）

```
Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; upgrade-insecure-requests
X-Content-Type-Options: nosniff
Referrer-Policy: no-referrer
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
Strict-Transport-Security: max-age=31536000; includeSubDomains
Cross-Origin-Opener-Policy: same-origin
```

- 本番ビルド（`npm run build`）の `dist/index.html` には、同じ方針の CSP を meta で入れています（`vite.config.ts` の `BUILD_CSP`）。
  meta では `frame-ancestors`（よそのページへの埋め込み禁止）と `upgrade-insecure-requests` を扱えないため、**ヘッダーでも送ってください**。
- 開発サーバー（`npm run dev`）には CSP を入れていません（即時反映のためのインラインスクリプトが止まるため）。
- 1枚資料の「HTML でダウンロード」で作るファイルには、スクリプトを一切動かさない CSP（`default-src 'none'; style-src 'unsafe-inline'; …`）を入れています。

## 2. 確認用に外へ出す場合

- 設立前の確認用に公開する場合は、認証で保護し、検索に載らないよう `X-Robots-Tag: noindex` を付けてください。
- 公開・配信は、持ち主の許可を得てから行います（このメモは設定案で、配信はしていません）。

## 3. このサイトの守り（コード側）

| 項目 | 内容 |
|---|---|
| 入力の表示 | React のテキスト描画だけ。`dangerouslySetInnerHTML`・`eval`・`innerHTML` は使わない（`scripts/check-copy.mjs` で検査） |
| Markdown 書き出し | 入力の改行をまとめ、`< > &` を文字参照に、Markdown 記号を `\\` で打ち消す（`src/export/markdown.ts`） |
| 下書き | このブラウザの localStorage だけ。容量超過・プライベートモード・破損・形式違いを区別して知らせる（`src/repository/draftRepository.ts`）。消すときは必ず確認 |
| 問い合わせ | 相談の入口は公式LINE（`src/contact.ts` の `LINE_URL`）。ご意見の主導線は書き込み専用フォーム（`VOICE_FORM_URL`。表示 ON/OFF は `VOICE_FORM_ENABLED`）。メール窓口はサイトからは送信しない・保存しない。入力内容を mailto リンク（件名・本文は URL エンコード）に入れ、利用者のメールソフトで送る。宛先は公式窓口 yattinams@gmail.com のみ（src/contact.ts） |
