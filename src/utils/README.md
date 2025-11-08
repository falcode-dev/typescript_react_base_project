# utils フォルダ

このフォルダは、アプリケーション全体で使用される汎用ユーティリティ関数を管理します。

## 使い方

### ユーティリティ関数の作成例

**utils/formatDate.ts**
```typescript
export const formatDate = (date: Date, format: string = 'YYYY-MM-DD'): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  
  return format
    .replace('YYYY', String(year))
    .replace('MM', month)
    .replace('DD', day);
};
```

**utils/debounce.ts**
```typescript
export const debounce = <T extends (...args: unknown[]) => void>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};
```

**utils/validateEmail.ts**
```typescript
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};
```

### ユーティリティ関数の使用例
```typescript
import { formatDate } from '@/utils/formatDate';
import { debounce } from '@/utils/debounce';
import { validateEmail } from '@/utils/validateEmail';

const formatted = formatDate(new Date());
const debouncedSearch = debounce(handleSearch, 300);
const isValid = validateEmail('user@example.com');
```

## 注意事項

- 純粋関数（副作用がない関数）を推奨します
- 機能固有のユーティリティは `features/` フォルダ内に配置してください
- 複数の場所で使用される汎用的な関数のみここに配置します
- 各関数は単一の責任を持つように設計します

