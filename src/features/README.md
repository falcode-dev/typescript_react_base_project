# features フォルダ

このフォルダは、ドメイン別・機能別に整理された機能モジュールを管理します。

## フォルダ構成

各機能は独立したフォルダとして管理します：

```
features/
├── auth/
│   ├── LoginPage.tsx        // ページコンポーネント
│   ├── loginSlice.ts        // Redux/RTK スライス（使用する場合）
│   ├── authAPI.ts           // API通信ロジック
│   └── components/          // その機能専用のコンポーネント
└── dashboard/
    ├── DashboardPage.tsx
    └── ...
```

## 使い方

### 機能フォルダの構成例

**auth/LoginPage.tsx**
```typescript
import { LoginForm } from './components/LoginForm';
import { useAuth } from './hooks/useAuth';

export const LoginPage = () => {
  const { login } = useAuth();
  // ...
};
```

**auth/components/LoginForm.tsx**
```typescript
// 認証機能専用のコンポーネント
export const LoginForm = () => {
  // ...
};
```

## 注意事項

- 機能ごとに自己完結的に管理します
- 機能間で共有する必要があるものは `components/` や `hooks/` に移動します
- 各機能フォルダ内に `components/`, `hooks/`, `types/` などのサブフォルダを作成しても構いません

