# クトゥルフ神話TRPG 6版 キャラクターシート管理アプリ

クトゥルフ神話TRPG（Call of Cthulhu）6版のキャラクターシートを管理するWebアプリです。

## 機能

- キャラクターシートの作成・編集・閲覧・削除
- 基本情報（名前・年齢・職業・出身地など）の管理
- 能力値（STR/CON/SIZ/INT/POW/DEX/APP/EDU）の管理
- 派生ステータス（HP/MP/SAN/ダメージボーナス）の自動計算
- 技能の管理（職業技能点・趣味技能点・成長チェック）
- 武器・所持品の管理
- キャラクターの背景情報管理
- キャラクター画像のアップロード（Supabase Storage）
- Supabase認証によるユーザー管理

## 技術スタック

- **フロントエンド**: React 19 + Vite + TypeScript
- **スタイリング**: Tailwind CSS
- **認証・DB**: Supabase (Auth + PostgreSQL + Storage)
- **ルーティング**: React Router v7
- **フォーム管理**: React Hook Form
- **デプロイ**: Vercel

## セットアップ

### 前提条件

- Node.js 18+
- npm または yarn
- Supabaseアカウント

### 1. リポジトリのクローン

```bash
git clone <repository-url>
cd coc-character-sheet
```

### 2. 依存関係のインストール

```bash
npm install
```

### 3. Supabaseプロジェクトのセットアップ

1. [Supabase](https://supabase.com) にサインアップ/ログイン
2. 新しいプロジェクトを作成
3. プロジェクトの **Settings > API** から以下を取得:
   - Project URL
   - `anon` public key

### 4. データベースのセットアップ

Supabaseダッシュボードの **SQL Editor** で以下のマイグレーションを実行:

```bash
# Supabase CLIを使う場合
npx supabase login
npx supabase link --project-ref <your-project-id>
npx supabase db push
```

または `supabase/migrations/20240101000000_create_characters.sql` の内容をSQL Editorに貼り付けて実行してください。

### 5. 環境変数の設定

```bash
cp .env.example .env.local
```

`.env.local` を編集して、Supabaseの情報を設定:

```
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 6. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで http://localhost:5173 を開いてください。

### 7. ビルド

```bash
npm run build
```

## Vercelへのデプロイ

### 方法1: GitHub連携（推奨）

1. GitHubにリポジトリをプッシュ
2. [Vercel](https://vercel.com) でアカウントを作成/ログイン
3. **New Project** → GitHubリポジトリを選択
4. **Environment Variables** に以下を設定:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. **Deploy** をクリック

### 方法2: Vercel CLIを使用

```bash
npm i -g vercel
vercel login
vercel --prod
```

### Supabaseの認証URL設定

Vercelデプロイ後、SupabaseダッシュボードでRedirect URLsを設定:

1. **Authentication > URL Configuration** を開く
2. **Site URL** に本番URLを設定: `https://your-app.vercel.app`
3. **Redirect URLs** に追加: `https://your-app.vercel.app/**`

## ディレクトリ構造

```
.
├── supabase/
│   └── migrations/
│       └── 20240101000000_create_characters.sql  # DBスキーマ
├── src/
│   ├── components/
│   │   ├── auth/          # 認証コンポーネント
│   │   ├── character/     # キャラクターシートコンポーネント
│   │   └── ui/            # 共通UIコンポーネント
│   ├── contexts/
│   │   └── AuthContext.tsx # 認証コンテキスト
│   ├── hooks/
│   │   └── useCharacter.ts # キャラクターデータフック
│   ├── lib/
│   │   ├── supabase.ts    # Supabaseクライアント
│   │   └── character.ts   # キャラクターデータヘルパー
│   ├── pages/
│   │   ├── LoginPage.tsx
│   │   ├── CharacterListPage.tsx
│   │   ├── CharacterCreatePage.tsx
│   │   ├── CharacterEditPage.tsx
│   │   └── CharacterViewPage.tsx
│   ├── types/
│   │   └── character.ts   # TypeScript型定義
│   ├── App.tsx
│   └── main.tsx
├── .env.example
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.ts
└── README.md
```

## ライセンス

MIT
