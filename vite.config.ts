import { defineConfig } from 'vite-plus';

export default defineConfig({
    // Relative paths, so the built game works from any folder on a web server
    base: './',
    build: {
        // Phaser is one large library, so a big bundle is expected
        chunkSizeWarningLimit: 2000,
    },
    fmt: {
        singleQuote: true,
        tabWidth: 4,
        printWidth: 120,
    },
    lint: {
        jsPlugins: [{ name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }],
        rules: { 'vite-plus/prefer-vite-plus-imports': 'error' },
        options: { typeAware: true, typeCheck: true },
    },
});
