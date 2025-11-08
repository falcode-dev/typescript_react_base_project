# assets フォルダ

このフォルダは、アプリケーションで使用する静的リソース（画像、フォント、スタイルなど）を管理します。

## フォルダ構成

- **images/**: 画像ファイル（.png, .jpg, .svg など）を配置します
- **fonts/**: カスタムフォントファイル（.woff, .woff2, .ttf など）を配置します
- **styles/**: グローバルスタイル、CSS変数、リセットCSSなどを配置します

## 使い方

### 画像の使用例
```typescript
import logo from '@/assets/images/logo.png';

<img src={logo} alt="Logo" />
```

### フォントの使用例
```css
@font-face {
  font-family: 'CustomFont';
  src: url('@/assets/fonts/custom-font.woff2') format('woff2');
}
```

### スタイルのインポート
```typescript
import '@/assets/styles/reset.css';
import '@/assets/styles/variables.css';
```

