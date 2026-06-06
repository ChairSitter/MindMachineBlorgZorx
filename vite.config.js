import { defineConfig } from 'vite';
import { resolve, join } from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const contentDir = resolve(__dirname, 'content');

/** Serve content/*.json at /content in dev; copy to dist on build. */
function contentPlugin() {
  return {
    name: 'content-json',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (!req.url?.startsWith('/content/')) return next();
        const rel = decodeURIComponent(req.url.slice('/content/'.length));
        const file = resolve(contentDir, rel);
        if (!file.startsWith(contentDir) || !fs.existsSync(file)) return next();
        res.setHeader('Content-Type', 'application/json');
        fs.createReadStream(file).pipe(res);
      });
    },
    closeBundle() {
      const out = join(resolve(__dirname, 'dist'), 'content');
      fs.mkdirSync(out, { recursive: true });
      fs.cpSync(contentDir, out, { recursive: true });
    },
  };
}

export default defineConfig({
  root: '.',
  publicDir: 'public',
  plugins: [contentPlugin()],
  build: {
    target: 'esnext',
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about.html'),
        mindMachine: resolve(__dirname, 'mind-machine/index.html'),
        mindMachineComic: resolve(__dirname, 'mind-machine/comic.html'),
        blorgzorx: resolve(__dirname, 'blorgzorx/index.html'),
        blorgzorxComic: resolve(__dirname, 'blorgzorx/comic.html'),
        valBernhard: resolve(__dirname, 'val-bernhard/index.html'),
        valBernhardComic: resolve(__dirname, 'val-bernhard/comic.html'),
        store: resolve(__dirname, 'store/index.html'),
      },
    },
  },
});
