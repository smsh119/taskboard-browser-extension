# TaskBoard Project Rules

These are the core guidelines and architectural decisions to follow when contributing to or modifying the TaskBoard browser extension.

## 1. Tech Stack
- **Framework**: React 19 + TypeScript (Strict Mode)
- **Styling**: Tailwind CSS v4 (CSS-first approach using `@import "tailwindcss"` in `src/index.css`)
- **Build Tool**: Vite + `vite-plugin-web-extension`
- **Extension API**: `webextension-polyfill` targeting Manifest V3

## 2. Cross-Browser Development (Chrome & Firefox)
- **Unified API**: ALWAYS use the Promise-based `browser.*` namespace imported from `webextension-polyfill`. NEVER use the callback-based `chrome.*` namespace directly. This is critical for cross-platform support.
- **Background Scripts**: Do not hardcode service workers or background scripts in `src/manifest.json`. Rely on the logic in `vite.config.ts` which injects `background.service_worker` for Chrome and `background.scripts` for Firefox at build time.
- **Build Verification**: Any new features must be tested against both build targets:
  - `npm run build:chrome`
  - `npm run build:firefox`

## 3. Design System & Aesthetics
- **Theme**: Dark mode by default, utilizing glassmorphic surfaces (`backdrop-blur`).
- **Color Palette**: 
  - Background: Deep charcoal (`#0d0d12`)
  - Accents: Purple-indigo gradients (`#7c3aed` to `#4f46e5`)
  - Status/Priorities: Red (`#ef4444` High), Amber (`#f59e0b` Medium), Emerald (`#10b981` Low).
- **Styling Method**: Prefer Tailwind utility classes. For persistent design tokens (colors, animations, typography), define them as CSS variables in `src/index.css` following the Tailwind v4 integration pattern.

## 4. State Management & Architecture
- **Separation of Concerns**: Keep components purely presentational where possible. Business logic and storage syncing must reside in custom hooks (`src/hooks/`).
- **Storage Access**: All reads/writes to `browser.storage.local` must be routed through `storage.ts` to ensure consistency.
- **Component Structure**: Keep components small, focused, and accessible (use appropriate ARIA roles and labels).

## 5. Code Quality
- Follow strict TypeScript typing. Avoid using `any`; define robust interfaces in `src/types/`.
- Ensure graceful handling of empty states (e.g., `EmptyState.tsx`) and loading states.
- Avoid bloating the extension with heavy npm packages. Use inline SVGs for icons instead of massive icon libraries.
