import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            'react-skeletonizer': path.resolve(__dirname, '../src'),
            'react-skeletonizer/styles.css': path.resolve(__dirname, '../src/styles/skeleton.css'),
        },
    },
});
