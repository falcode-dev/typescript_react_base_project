# lib フォルダ

このフォルダは、ライブラリの設定や初期化コードを管理します。

## 使い方

### React Query の設定例

**lib/queryClient.ts**
```typescript
import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5分
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});
```

### App.tsx での使用例

```typescript
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      {/* アプリケーションのコンテンツ */}
    </QueryClientProvider>
  );
}
```

## 注意事項

- ライブラリの初期化や設定を行うファイルをここに配置します
- アプリケーション全体で使用される設定のみをここに配置します
- 機能固有の設定は `features/` フォルダ内に配置してください

