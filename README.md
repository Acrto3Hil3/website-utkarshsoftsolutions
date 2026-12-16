# Utkarsh Soft Solutions — film and artwork

The sunrise reveals the company name and fades out before the homepage mounts. The closing shot assembles the US monogram and name from particles. The film and portfolio share local artwork, with full-resolution backup URLs and embedded previews.

**Manual edits**

- The project PNGs are in `src/assets/originals/`: `gupta-garage.png`, `quantara-overview.png` and `quantara-news.png`. `src/film/media.ts` imports them directly. In that order, `public/film/ref_1.webp` through `ref_3.webp` are backups, not the source files. Keep these and the JPG/PNG previews in `src/assets/preview/` in sync when replacing artwork. `public/film/michi-mark.webp` is the symbol cropped from the MICHI logo. `public/film/utkarsh.webp` is the wordmark. `public/favicon.svg` is the US monogram and browser icon.
- Edit captions, links, chapter order and Gupta screen crops in `src/story.ts`; portfolio details are in `src/site/catalog.ts`. If replacing the Gupta montage, retain the 1280 × 853 layout or adjust the crop coordinates.
- Intro timings are in `src/film/opening.css`; the closing particle motion is in `signature()` in `src/film/passages.ts`. The matching `src/assets/preview/us-mask.txt` records the monogram and wordmark on a 128 × 128 grid (`.` background, `B` cool, `W` warm). Rebuild and redeploy after editing source files. Do not edit `dist/` directly.

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
