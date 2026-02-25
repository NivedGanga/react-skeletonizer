import { defineConfig } from 'tsup';
import { copyFileSync, mkdirSync } from 'fs';
import { resolve } from 'path';

export default defineConfig({
    entry: ['src/index.ts'],
    format: ['esm', 'cjs'],
    dts: true,
    sourcemap: true,
    clean: true,
    external: ['react', 'react-dom'],
    treeshake: true,
    splitting: false,
    onSuccess: async () => {
        // Copy CSS to dist
        mkdirSync(resolve('dist'), { recursive: true });
        copyFileSync(
            resolve('src/styles/skeleton.css'),
            resolve('dist/skeleton.css')
        );
        console.log('✅ Copied skeleton.css to dist/');
    },
});
