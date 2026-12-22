import { fileURLToPath, URL } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
    base: './',
    plugins: [react(), tailwindcss()],
    server: {
        allowedHosts: ['sb-62lqdeowxf7t.vercel.run', 'sb-2rybin3wnjrr.vercel.run', 'sb-2kd21rt4q5b8.vercel.run'],
    },
    resolve: {
        alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
});
