# App.tsx の役割

`App.tsx` は、アプリケーションの**ルートコンポーネント**として機能します。アプリケーション全体の構造と設定を定義する重要な役割を担います。

## 主な役割

### 1. ルーティングの統合
`pages/` フォルダ内のページコンポーネントをルーティングで統合します。

### 2. グローバルプロバイダーの設定
状態管理（Redux、Context）、テーマ、i18n などのプロバイダーを設定します。

### 3. グローバルレイアウトの定義
ヘッダー、フッター、サイドバーなど、全ページで共通するレイアウト要素を配置します。

### 4. エラーハンドリング
エラーバウンダリーやグローバルなエラーハンドリングを設定します。

## 典型的な構成例

### 基本的なルーティング設定

```typescript
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Home } from '@/pages/Home';
import { About } from '@/pages/About';
import { NotFound } from '@/pages/NotFound';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
```

### React Query とプロバイダーを含む構成

```typescript
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';
import { ThemeProvider } from '@/components/ThemeProvider';
import { I18nextProvider } from 'react-i18next';
import i18n from '@/i18n';
import { Home } from '@/pages/Home';
import { About } from '@/pages/About';
import { NotFound } from '@/pages/NotFound';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <I18nextProvider i18n={i18n}>
        <ThemeProvider>
          <BrowserRouter>
            <div className="app">
              <Header />
              <main>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
              <Footer />
            </div>
          </BrowserRouter>
        </ThemeProvider>
      </I18nextProvider>
    </QueryClientProvider>
  );
}

export default App;
```

### router.tsx を使用する場合

`router.tsx` でルーティング設定を分離する場合：

**router.tsx**
```typescript
import { Routes, Route } from 'react-router-dom';
import { Home } from '@/pages/Home';
import { About } from '@/pages/About';
import { NotFound } from '@/pages/NotFound';

export const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};
```

**App.tsx**
```typescript
import { BrowserRouter } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';
import { AppRouter } from '@/router';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <div className="app">
          <Header />
          <main>
            <AppRouter />
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
```

## ファイル構成との関係

```
src/
├── main.tsx          → React アプリのエントリーポイント（App.tsx をレンダリング）
├── App.tsx           → ルートコンポーネント（ルーティング、プロバイダー、レイアウト）
├── router.tsx        → ルーティング設定（オプション）
└── pages/            → 実際のページコンポーネント（App.tsx から呼び出される）
    ├── Home.tsx
    ├── About.tsx
    └── NotFound.tsx
```

## 注意事項

- `App.tsx` は薄く保ち、ビジネスロジックは `features/` や `pages/` に配置します
- ルーティングが複雑になる場合は `router.tsx` に分離することを検討します
- プロバイダーは必要なものだけを追加し、ネストが深くなりすぎないように注意します
- React Query を使用する場合、サーバー状態管理は React Query が担当するため、Redux や Zustand などの状態管理ライブラリは通常不要です
- クライアント側のUI状態（モーダルの開閉など）は Context API や `useState` で管理します

