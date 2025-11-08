# hooks フォルダ

このフォルダは、アプリケーション全体で再利用可能なカスタムフックを管理します。

## 使い方

### カスタムフックの作成例

**hooks/useAuth.ts**
```typescript
import { useState, useEffect } from 'react';

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 認証状態の取得
  }, []);

  return { user, loading };
};
```

### React Query を使用したデータフェッチングフック

**hooks/useUsers.ts**（React Query を使用）
```typescript
import { useQuery } from '@tanstack/react-query';
import { userService } from '@/services/userService';

export const useUsers = () => {
  return useQuery({
    queryKey: ['users'],
    queryFn: () => userService.getUsers(),
  });
};
```

**hooks/useUser.ts**
```typescript
import { useQuery } from '@tanstack/react-query';
import { userService } from '@/services/userService';

export const useUser = (id: string) => {
  return useQuery({
    queryKey: ['user', id],
    queryFn: () => userService.getUserById(id),
    enabled: !!id, // id が存在する場合のみ実行
  });
};
```

### カスタムフックの使用例
```typescript
import { useAuth } from '@/hooks/useAuth';
import { useUsers } from '@/hooks/useUsers';

const MyComponent = () => {
  const { user, loading } = useAuth();
  const { data: users, isLoading, error } = useUsers();
  
  if (isLoading) return <div>読み込み中...</div>;
  if (error) return <div>エラーが発生しました</div>;
  
  // ...
};
```

## 注意事項

- 機能固有のフックは `features/` フォルダ内に配置してください
- 複数の場所で使用される汎用的なフックのみここに配置します
- フック名は必ず `use` で始めます

