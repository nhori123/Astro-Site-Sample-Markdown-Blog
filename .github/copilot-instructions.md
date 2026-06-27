# Project Instructions for GitHub Copilot

このリポジトリは Astro **v6**（minimal）をベースにした Web サイトです。
Cloudflare Workers にデプロイすることを前提としています。
コンテンツ (記事など) は microCMS で管理されており、microCMS のドキュメントを Cloudflare Workers 上でホストするためのプロジェクトです。
SSR で動作させるため、Astro を選択しています。

Copilot は以下のルール・方針に従ってコード補完・提案を行ってください。

---

## 技術スタック
- Astro v6+
- TypeScript 有効
- Cloudflare Workers（Cloudflare Pages は非対応）
- @astrojs/cloudflare v13+ を使用
- microCMS SDK を使用して microCMS の API からデータを取得

---

## MCP（Model Context Protocol）の方針

- このプロジェクトでは Astro MCP とmicrocms-document-mcpが利用可能である。
- Copilot は、AstroとmicroCMSに関することは必ずMCP を利用して最新の情報を確認する。
- 特にAstro v6は大幅な変更があるため、MCP を活用して最新の情報を把握し、古い情報に基づいた提案を避けること。

---

## Cloudflare Workers の仕様

- このプロジェクトは Cloudflare Workers にデプロイすることを前提とする。
- **Astro v6は、Cloudflare Pages へのデプロイはサポートされていないため、Pages 固有の機能や構成は使用禁止**。
- Cloudflare Workers に関する情報は、必ず公式サイトで最新の情報を確認すること。（個人ブログなどの情報は古い情報があるため、必ず公式情報を参照すること）
- 環境変数・シークレットは `astro:env/server` の `getSecret()` で取得する。`import.meta.env` や `process.env` はの使用禁止。
- ローカル開発では `.dev.vars` ファイルに環境変数を記述する（`.dev.vars.sample` を参照）。本番環境の環境変数は Cloudflare ダッシュボードで設定する。

---
## フォルダ構成
```
project-root/
├── public/                         # Astroが処理しない静的ファイル
│   ├── css/
│   │   └── pico.min.css            # 外部CSSライブラリ（最適化不要）
│   ├── js/
│   │   └── alpine.min.js           # 外部JSライブラリ（最適化不要）
│   └── favicon.svg
│
├── src/
│   ├── pages/                      # ルーティング（Astro公式の必須ディレクトリ）
│   │   ├── index.astro
│   │   └── blog/[slug].astro
│   │
│   ├── components/                 # UIコンポーネント
│   │   └── Header.astro
│   │
│   ├── layouts/                    # ページレイアウト
│   │   └── BaseLayout.astro
│   │
│   ├── scripts/                    # クライアントサイドJS/TS（Astroがバンドル）
│   │   ├── menu.ts                 # DOM操作・UIイベントなど
│   │   └── form.js                 # JSでもOK（TSと混在可）
│   │
│   ├── lib/                        # サーバサイド専用ロジック（クライアントに露出しない）
│   │   └── microcms.ts             # microCMS SDKクライアント
│   │
│   └── images/                     # Astroが最適化する画像
│
├── .dev.vars                       # ローカル開発用環境変数（**git管理外**）
├── .dev.vars.sample                # ローカル開発用環境変数のサンプル
├── astro.config.mjs                # Cloudflare adapter設定
├── wrangler.jsonc                  # Workers設定（assets: dist/）
├── package.json
└── tsconfig.json

```

---
## コーディング規約
- TypeScript を使用することが推奨されるが、クライアントサイドのコードは JavaScript でも問題ない。
- クライアントサイドのコードは `src/scripts/` に配置し、Astro がバンドルして提供すること。
- サーバサイド専用のコード（APIクライアント、ユーティリティ関数など）は `src/lib/` に配置し、クライアントに露出しないようにすること。
- 外部ライブラリ（CSS/JS）は `public/` に配置し、Astroの最適化を避けること。
- 環境変数は `astro:env/server` の `getSecret()` を使用して取得し、`import.meta.env` や `process.env` は使用禁止。
- コードのスタイルはプロジェクト全体で一貫性を保つこと。特に、Astroの公式ドキュメントやCloudflare Workersの公式ドキュメントで推奨されているスタイルガイドに従うこと。
- 最新の情報を常に確認し、古い情報に基づいた提案を避けること。特にAstro v6は大幅な変更があるため、MCP を活用して最新の情報を把握すること。
- コードの品質を保つため、必要に応じてコメントを追加し、コードの意図や重要なポイントを明確にすること。
- セキュリティに関するベストプラクティスを遵守し、特に環境変数やシークレットの管理には注意を払うこと。
- パフォーマンスを考慮し、必要に応じてコードの最適化を行うこと。ただし、過度な最適化は避け、コードの可読性を優先すること。
- コードの変更や追加を行う際は、プロジェクトの全体的な構成やスタイルに合わせること。
- 変更を加える前に、関連するドキュメントやガイドラインを確認し、プロジェクトの方針に沿った変更を行うこと。

---
## 命名ルール

| 種類 | 命名規則 | 例 |
|------|----------|-----|
| クラス名/コンポーネント | PascalCase | `Header.astro` |
| レイアウト | PascalCase | `BaseLayout.astro` |
| 変数・関数 | camelCase | `fetchBlogList()` |
| 定数 | UPPER_SNAKE_CASE | `API_BASE_URL` |
| lib ファイル | camelCase.ts | `microcms.ts` |
| scripts | camelCase.ts/js | `menu.ts` |
| 動的ルート | [param].astro | `[slug].astro` |

- クラスやコンポーネントのファイル名は、クラスやコンポーネント名と一致させること。 例: `Header.astro` には `Header` コンポーネントが含まれる。

- **禁止事項**
  - コンポーネント名とファイル名が一致しない命名は禁止。
  - 役割が不明確/曖昧な抽象的な名前は禁止。
