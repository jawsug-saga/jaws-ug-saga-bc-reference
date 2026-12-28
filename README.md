# AWS BuilderCards v2 初心者リファレンス

AWS BuilderCards v2 を初めてプレイする人向けのリファレンスサイトです。カード一覧、おすすめの組み合わせ、初心者ガイドを提供します。

## 技術スタック

- [Astro](https://astro.build/) - 静的サイトジェネレーター
- [Tailwind CSS](https://tailwindcss.com/) - ユーティリティファースト CSS
- [Cloudflare Workers](https://workers.cloudflare.com/)（Static Assets） - ホスティング

## ローカル開発

```bash
npm install
npm run dev
```

http://localhost:4321 でサイトが起動します。

## ビルド

```bash
npm run build
```

`dist/` ディレクトリに静的ファイルが生成されます。

## デプロイ

Cloudflare Workers（jawsug-saga アカウント）にデプロイします。公開 URL は https://builder-cards.jawsug-saga.workers.dev です。

main にマージすると、Workers Builds が自動でビルドしてデプロイします。手動でデプロイする場合:

```bash
npm run deploy
```

手動の場合は、事前に `npx wrangler login` で jawsug-saga アカウントへのアクセスを許可してください。

- ビルドコマンド: `npm run build`
- 出力ディレクトリ: `dist/`
- Node.js バージョン: 22.23.4 以上（Astro 7 の要件。`.node-version` で 24 を指定）

ローカルで Cloudflare Workers 環境を試す場合:

```bash
npm run build
npm run workers:dev
```

## ディレクトリ構造

```
├── public/
│   └── icons/          # AWS サービスアイコン (SVG)
├── src/
│   ├── components/     # 共通コンポーネント
│   ├── data/           # カード・コンボ・パターンデータ
│   ├── i18n/           # 日英の切り替えと英訳 (en.ts)
│   ├── layouts/        # ページレイアウト
│   ├── pages/[...lang]/ # ページ (index, cards, cheatsheet, guide, expansions)
│   └── styles/         # グローバル CSS
├── astro.config.mjs
├── tailwind.config.mjs
├── wrangler.jsonc      # Cloudflare Workers 設定
└── package.json
```

## ページ構成

| ページ | パス | 内容 |
|--------|------|------|
| ホーム | `/` | サイト概要、ナビゲーション |
| カード一覧 | `/cards/` | 36サービスカードをカテゴリ別に表示 |
| チートシート | `/cheatsheet/` | EC2/Lambda/S3を軸としたおすすめコンボ |
| 初心者ガイド | `/guide/` | 公式ルールに沿った準備・手番の流れ、戦略 |
| 拡張パック | `/expansions/` | 拡張パックの概要とカード一覧 |

英語版は、それぞれ `/en/` 以下（例: `/en/cards/`）にあります。

## 日本語と英語

ページやデータには日本語を書き、`t('日本語')` で表示します。英訳は `src/i18n/en.ts` に、日本語の原文をキーにして書きます。英訳がない文があると、ビルドが失敗します。

## ダークモード

最初は OS の設定に従い、ヘッダーのボタンで切り替えると、選んだテーマをブラウザに保存します。印刷は常にライト表示です。

## 参考リンク

- [AWS BuilderCards 公式](https://aws.amazon.com/jp/builders-flash/202509/builder-cards-2nd-edition/)
- [JAWS-UG 佐賀](https://jawsug-saga.connpass.com/)

## 謝辞

- [楽しみながら学べる AWS BuilderCards の遊び方、そして日本語化に込めた思い](https://aws.amazon.com/jp/builders-flash/202405/japanese-builder-cards/)
- [AWS BuilderCards 2nd Edition 完全ガイド (Zenn - issy)](https://zenn.dev/issy/articles/zenn-aws-buildercards)
- [AWS BuilderCards 2nd Edition の遊び方](https://aws.amazon.com/jp/builders-flash/202509/builder-cards-2nd-edition/)
- [JAWS-UG AWS BuilderCards 日本語化プロジェクト](https://github.com/jaws-ug/AWS-BuilderCards-Japanese)

## ライセンス

このリポジトリのコードは MIT ライセンスで提供されています。

AWS サービスアイコンは [AWS Architecture Icons](https://aws.amazon.com/jp/architecture/icons/) の利用規約に従います。
