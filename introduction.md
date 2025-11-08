## TypeScript・React のプロジェクトを作成する方法
コマンドプロンプトを開き、以下のコマンドを実行する。

```
npm create vite@latest xxxxx -- --template react-ts
※ xxxxx の部分はプロジェクトフォルダ名なので、任意の名前をつける。
```

次にリセットCSSのインストールを行う。
以下のコマンドをルートフォルダから実行する。

```
npm install --save ress
```

フォルダ構成は以下を参考に構築。

```
my-app/
├── public/
│    ├── index.html
│    └── favicon.ico
├── src/
│    ├── assets/
│    │    ├── images/
│    │    ├── fonts/
│    │    └── styles/         // global styles, variables, reset.css など
│    ├── components/         // 汎用的な UI コンポーネント群
│    │    ├── Button/
│    │    │    ├── Button.tsx
│    │    │    ├── Button.module.css  // または styled／css-in-js
│    │    │    └── index.ts
│    │    └── …                // 他コンポーネント
│    ├── features/           // ドメイン別・機能別に切ったフォルダ
│    │    ├── auth/
│    │    │    ├── LoginPage.tsx
│    │    │    ├── loginSlice.ts      // Redux/RTK 使うなら
│    │    │    ├── authAPI.ts
│    │    │    └── components/        // その機能内の専用コンポーネント
│    │    └── dashboard/
│    │         ├── DashboardPage.tsx
│    │         └── …
│    ├── hooks/              // 再利用可能なカスタムフック
│    │    ├── useAuth.ts
│    │    ├── useFetch.ts
│    │    └── …
│    ├── pages/              // ルーティング対象のページコンポーネント
│    │    ├── Home.tsx
│    │    ├── About.tsx
│    │    └── NotFound.tsx
│    ├── services/           // API通信・外部サービス統合
│    │    ├── apiClient.ts
│    │    └── userService.ts
│    ├── store/              // グローバル状態管理（Context, Redux, Zustandなど）
│    │    ├── store.ts
│    │    └── slices/
│    ├── types/              // TypeScript の型定義
│    │    └── index.ts
│    ├── utils/              // 汎用ユーティリティ関数
│    │    ├── formatDate.ts
│    │    └── …
│    ├── App.tsx
│    ├── index.tsx           // React DOM のエントリポイント
│    └── router.tsx          // ルーティング設定（必要なら）
├── .eslintrc.js
├── .prettierrc
├── tsconfig.json
├── vite.config.ts
└── README.md
```

英語化対応もするので、以下のコマンドを実行する。

```
npm install react-i18next i18next
```

i18n ライブラリは以下のようにファイルを管理することで、設定ごとに表示言語を切り替えてくれる。

```
src/
├── i18n/
│   ├── en.json
│   ├── ja.json
│   └── index.ts  // 言語切り替えロジック
└── components/
```

フェッチデータなどを効率よく使えるように、tanstack/react-query を使用する。
インストールは以下のコマンドから実施。

```
npm install @tanstack/react-query
```

あと、アイコンも使えるようにしておく。
以下のコマンドでインストール可能。

```
npm install react-icons
```