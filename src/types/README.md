# types フォルダ

このフォルダは、TypeScript の型定義を管理します。

## 使い方

### 型定義の作成例

**types/index.ts**
```typescript
// ユーザー関連の型
export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
}

// API レスポンスの型
export interface ApiResponse<T> {
  data: T;
  message: string;
  status: number;
}

// コンポーネントの Props 型
export interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}
```

### 型定義の使用例
```typescript
import { User, ApiResponse } from '@/types';

const fetchUser = async (): Promise<ApiResponse<User>> => {
  // ...
};
```

## 推奨される構成

型定義が多い場合は、機能やドメインごとに分割することもできます：

```
types/
├── index.ts          // 共通型や再エクスポート
├── user.ts           // ユーザー関連の型
├── api.ts            // API関連の型
├── ress.d.ts         // 外部ライブラリの型定義拡張
└── ...
```

### 外部ライブラリの型定義拡張

型定義が提供されていない外部ライブラリ（例：`ress`）を使用する場合、`.d.ts`ファイルを作成して型定義を追加できます：

**types/ress.d.ts**
```typescript
declare module 'ress' {
  const content: string;
  export default content;
}
```

## 注意事項

- アプリケーション全体で使用される共通の型をここに配置します
- 機能固有の型は `features/` フォルダ内に配置することもできます
- 型定義は再利用性と保守性を考慮して設計します

