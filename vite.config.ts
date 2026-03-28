import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import webExtension from 'vite-plugin-web-extension';
import { readFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const target = (process.env.TARGET as 'chrome' | 'firefox') ?? 'chrome';

function getManifest() {
  const base = JSON.parse(
    readFileSync(resolve(__dirname, 'src/manifest.json'), 'utf-8')
  );

  const shared = {
    ...base,
    action: {
      ...base.action,
      default_popup: 'src/popup.html',
    },
  };

  if (target === 'firefox') {
    return {
      ...shared,
      background: {
        scripts: ['src/background.ts'],
      },
      browser_specific_settings: {
        gecko: {
          id: 'taskboard@extension',
          strict_min_version: '109.0',
        },
      },
    };
  }

  return {
    ...shared,
    background: {
      service_worker: 'src/background.ts',
    },
  };
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    webExtension({
      manifest: getManifest,
      browser: target,
    }),
  ],
  build: {
    outDir: `dist/${target}`,
    emptyOutDir: true,
  },
});
