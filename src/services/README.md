# services フォルダ

このフォルダは、API通信や外部サービスとの統合ロジックを管理します。

## 使い方

### API クライアントの作成例

**services/apiClient.ts**
```typescript
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

export const apiClient = {
  get: async <T>(endpoint: string): Promise<T> => {
    const response = await fetch(`${API_BASE_URL}${endpoint}`);
    if (!response.ok) throw new Error('API Error');
    return response.json();
  },
  post: async <T>(endpoint: string, data: unknown): Promise<T> => {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('API Error');
    return response.json();
  },
};
```

### サービス層の作成例

**services/userService.ts**
```typescript
import { apiClient } from './apiClient';
import { User } from '@/types';

export const userService = {
  getUsers: async (): Promise<User[]> => {
    return apiClient.get<User[]>('/users');
  },
  getUserById: async (id: string): Promise<User> => {
    return apiClient.get<User>(`/users/${id}`);
  },
  createUser: async (user: Omit<User, 'id'>): Promise<User> => {
    return apiClient.post<User>('/users', user);
  },
};
```

### React Query と組み合わせた使用例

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

export const useUser = (id: string) => {
  return useQuery({
    queryKey: ['user', id],
    queryFn: () => userService.getUserById(id),
    enabled: !!id,
  });
};
```

**コンポーネントでの使用例**
```typescript
import { useUsers } from '@/hooks/useUsers';

const UserList = () => {
  const { data: users, isLoading, error } = useUsers();

  if (isLoading) return <div>読み込み中...</div>;
  if (error) return <div>エラーが発生しました</div>;

  return (
    <ul>
      {users?.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
};
```

## 注意事項

- API通信のロジックを一元管理します
- エラーハンドリングやリトライロジックもここに実装します
- 認証トークンの管理なども `apiClient.ts` で行います
- React Query を使用する場合、データフェッチングの状態管理（loading, error など）は React Query が自動的に管理します

