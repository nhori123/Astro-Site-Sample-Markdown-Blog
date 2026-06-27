# Astro v6 + Markdown(blog) サンプルサイト

Astro v6 と Markdown(blog) を組み合わせた、Cloudflare Workers 向けのサンプルサイトです。

このテンプレートでは、Markdown(blog) に保存した記事一覧を Astro の SSR で表示します。（記事詳細はSSGです）
ホーム、記事一覧、記事詳細、サイトマップまでひと通り入っているので、Markdown ベースのブログサイトをそのまま立ち上げたいときの土台としてご利用いただけます。

※robots.txt、GA4、Google Search Console は含まれていませんが、必要に応じて追加可能です。
※[設定メモ.md](設定メモ.md) は作者の私的メモなので、テンプレート利用時は無視してください。

## 特徴
- Astro v6 で構築
- Cloudflare Workers デプロイ前提
- Markdown(blog) から記事一覧、記事詳細を取得
- ブログ一覧はページネーション対応
- サイトマップを用意
- `src\consts.ts` の内容を各ページの既定値として利用
- Pico CSS を利用
- Alpine.js を利用 (戻るボタンとホームでの新着記事遅延表示)
- BMC（Buy Me a Coffee）を利用

## 動作環境
- Node.js 22.12.0 以上
- Cloudflare アカウント
- BMC アカウント（任意）

## クイックスタート

1. リポジトリを取得します。

```bash
git clone <このリポジトリのURL>
cd astro-test5
```

2. 依存関係をインストールします。

```bash
npm install
```

3. まず、サイトの既定値を `src/consts.ts` で調整します。

`SITE_NAME`、`SITE_TITLE`、`SITE_IMAGE`、`SITE_DESCRIPTION`、`OG_TYPE` を自分のサイトに合わせて変更してください。各ページのタイトルや OG 情報の初期値として使われます。

4. ローカル開発用の環境変数を用意します。必要に応じて `.dev.vars` を作成し、`BMC_ID` を設定してください。（任意）

5. 開発サーバーを起動します。

```bash
npx astro build && npx wrangler dev
```

6. ブラウザで表示を確認します。ブログ記事は `src/content/blog/` に Markdown ファイルを追加すると、自動で一覧と詳細に反映されます。

## ローカルでの確認
開発環境では `npx astro build && npx wrangler dev` で確認できます。

## Markdown側（ブログ記事）で用意するフロントフォーマッタ

ブログ記事は `src/content/blog/` に Markdown ファイルとして置きます。各記事には、少なくとも次の frontmatter を用意してください。

```md
---
title: 記事のタイトル
pubDate: 2026-06-21
updatedDate: 2026-06-21
image: /images/sample.webp
description: 記事の概要文です。
---
```

`updatedDate` と `image`、`description` は省略できます。`updatedDate` を空欄にする場合は、`updatedDate: ""` のように書いていただいて問題ありません。

記事ファイル名はそのまま URL の元になります。たとえば `src/content/blog/hello-world.md` は `blog/hello-world` として扱われます。

## 環境変数
`astro:env/server` の `getSecret()` で取得しています。

ローカル開発では `.dev.vars` に次の値を設定してください。
- BMC_ID

本番環境では、Cloudflare 側で同じシークレットを登録してください。

## ページ構成

- `/` - ホームページです。新着記事や導線をまとめています。
- `/blog/` - ブログ一覧ページです。ページネーション付きで記事を表示します。
- `/blog/[slug]/` - ブログ詳細ページです。Markdown 本文を表示し、前の記事・次の記事へ移動できます。
- `src/content/blog/` - ブログ記事の Markdown を置く場所です。
- `src/components/` - ヘッダー、フッター、戻るボタン、BMC ウィジェットなどの共通部品です。
- `src/layouts/BaseLayout.astro` - 全ページで共通するレイアウトです。

## 追加情報

### ブログ一覧のページネーション
[src/pages/blog/[...page].astro](src/pages/blog/%5B...page%5D.astro) で制御しています。
このファイル内の `pageSize` を変更すると、1ページあたりに表示する記事数を調整できます。

### 予約投稿（簡易）
ブログ記事（Markdown）の `pubDate` を将来の日付にすると、日本時間がその日になるまでは記事一覧に表示されません。ただし、記事詳細の URL を知っていれば直接アクセスできます。

## デプロイ
このプロジェクトは Cloudflare Pages ではなく、Cloudflare Workers にデプロイします。

デプロイ前に、次の内容をご確認ください。

- `astro.config.mjs` の `site` を本番 URL に変更する
- Cloudflare 側に `BMC_ID` を登録する（任意）

## License
このテンプレート本体は MIT License で公開しています。

Astro、Cloudflare、PicoCSS、Alpine.js はこのリポジトリのライセンスとは別に、それぞれの提供元が定めるライセンスや利用条件に従ってください。