import { defineConfig } from 'cf/config';

export default defineConfig({
    worker: {
        name: 'astro7-smps-flyback',
        compatibilityDate: '2026-12-13',
    },
});