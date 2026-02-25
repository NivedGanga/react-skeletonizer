# 💀 react-skeletonizer

> Automatically generate animated skeleton UIs from your React component tree — like Flutter's Skeletonizer, for React.

[![npm](https://img.shields.io/npm/v/react-skeletonizer)](https://www.npmjs.com/package/react-skeletonizer)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-blue)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## ✨ Features

- **Zero-config skeleton generation** — wrap any component tree and get instant loading placeholders
- **Preserves layout** — skeleton shapes match your real UI structure (images, text, buttons, headings)
- **Animated shimmer** — smooth CSS-only shimmer effect with no JS overhead
- **Fully customizable** — colors, border radius, animation speed, per-element opt-out
- **Tiny bundle** — no external UI dependencies, tree-shakable ESM + CJS
- **SSR-safe** — works with Next.js and any SSR framework
- **TypeScript-first** — strict types with full IntelliSense

---

## 📦 Installation

```bash
npm install react-skeletonizer
```

---

## 🚀 Quick Start

```tsx
import { Skeletonizer } from 'react-skeletonizer';
import 'react-skeletonizer/styles.css';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <Skeletonizer loading={loading}>
      <UserCard />
    </Skeletonizer>
  );
}
```

When `loading={true}`, the component tree is automatically replaced with animated skeleton placeholders. When `loading={false}`, your real content renders normally.

---

## 🔧 API Reference

### `<Skeletonizer>`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `loading` | `boolean` | — | **Required.** Show skeleton or real content |
| `shimmer` | `boolean` | `true` | Enable shimmer animation |
| `borderRadius` | `number` | `4` | Skeleton corner radius in px |
| `duration` | `number` | `1.5` | Shimmer cycle duration in seconds |
| `baseColor` | `string` | `#e0e0e0` | Skeleton fill color |
| `shimmerColor` | `string` | `#f5f5f5` | Shimmer highlight color |

### `<SkeletonBlock>`

A standalone rectangular skeleton placeholder.

| Prop | Type | Default |
|------|------|---------|
| `width` | `string \| number` | `'100%'` |
| `height` | `string \| number` | `'1rem'` |
| `borderRadius` | `string \| number` | inherited |
| `shimmer` | `boolean` | `true` |

### `<SkeletonText>`

A multi-line text skeleton placeholder.

| Prop | Type | Default |
|------|------|---------|
| `lines` | `number` | `1` |
| `lineHeight` | `string \| number` | `'0.875rem'` |
| `width` | `string \| number` | `'100%'` |
| `shimmer` | `boolean` | `true` |

### `useSkeletonizer()` Hook

Imperative API for programmatic use:

```tsx
import { useSkeletonizer } from 'react-skeletonizer';

function MyComponent({ isLoading }) {
  const { skeletonize } = useSkeletonizer(isLoading, {
    shimmer: true,
    borderRadius: 8,
  });

  return <div>{skeletonize(<UserCard />)}</div>;
}
```

---

## 🎨 Customization

### CSS Custom Properties

Override these variables to theme all skeletons globally:

```css
:root {
  --skeleton-base-color: #1a1d27;
  --skeleton-shimmer-color: #2a2e3f;
  --skeleton-duration: 2s;
  --skeleton-radius: 8px;
}
```

### Skip Specific Elements

Add `data-skeleton-ignore` to any element you want rendered as-is during loading:

```tsx
<Skeletonizer loading={true}>
  <div>
    <h1>Title gets skeletonized</h1>
    <nav data-skeleton-ignore>This stays visible</nav>
  </div>
</Skeletonizer>
```

---

## 🤔 How It Works

`Skeletonizer` recursively traverses your React element tree using `React.Children.map` and replaces visible content:

| Element | Replacement |
|---------|-------------|
| `<img>` | `SkeletonBlock` (matches width/height) |
| `<button>`, `<a>`, `<input>` | `SkeletonBlock` (button-sized) |
| `<h1>`–`<h6>` | `SkeletonText` (scaled to heading size) |
| `<p>`, `<span>`, `<label>` | `SkeletonText` (estimated line count) |
| Text strings | `SkeletonText` |
| Container `<div>`, `<section>` | Cloned with children recursively skeletonized |

Layout containers (flex, grid) are preserved so the skeleton exactly matches your real UI structure.

---

## 🏁 Comparison

| Feature | react-skeletonizer | react-loading-skeleton | react-content-loader |
|---------|:-:|:-:|:-:|
| Auto-generate from components | ✅ | ❌ | ❌ |
| Zero-config | ✅ | ❌ | ❌ |
| Preserves layout | ✅ | ❌ | ❌ |
| CSS-only animation | ✅ | ✅ | ❌ (SVG) |
| TypeScript | ✅ | ✅ | ✅ |
| SSR compatible | ✅ | ✅ | ✅ |
| Bundle size | ~3kb | ~3kb | ~5kb |

---

## 📁 Project Structure

```
react-skeletonizer/
├── src/
│   ├── components/
│   │   ├── Skeletonizer.tsx     ← Main wrapper component
│   │   ├── SkeletonBlock.tsx    ← Rectangular placeholder
│   │   ├── SkeletonText.tsx     ← Text-line placeholder
│   │   └── index.ts
│   ├── hooks/
│   │   └── useSkeletonizer.tsx  ← Hook API
│   ├── utils/
│   │   └── elementParser.ts     ← Element detection utilities
│   ├── styles/
│   │   └── skeleton.css         ← Shimmer animation
│   └── index.ts                 ← Public API barrel
├── example/                     ← Vite demo app
├── package.json
├── tsconfig.json
└── tsup.config.ts
```

---

## 📤 Publishing

```bash
# Build
npm run build

# Login to npm
npm login

# Publish
npm publish

# Version bump
npm version patch   # 1.0.0 → 1.0.1
npm version minor   # 1.0.0 → 1.1.0
npm version major   # 1.0.0 → 2.0.0
```

### Peer Dependencies

Consumers must have React 18+ installed:

```json
{
  "peerDependencies": {
    "react": ">=18.0.0",
    "react-dom": ">=18.0.0"
  }
}
```

---

## 🤝 Contributing

1. Fork the repo
2. Create a feature branch: `git checkout -b feat/my-feature`
3. Write your code with tests
4. Run `npm run build` to verify
5. Submit a PR

---

## 📄 License

MIT © react-skeletonizer contributors
