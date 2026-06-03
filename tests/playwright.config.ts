import { defineConfig } from '@playwright/test';

export default defineConfig({
    // Force headless mode in CI environments
    use: {
        headless: !!process.env.CI,
        screenshot: 'only-on-failure',
        trace: 'retain-on-failure',
        video: 'on-first-retry',
    },
    // Reduce workers to 1 or 2 in CI to avoid resource throttling issues
    workers: process.env.CI ? 1 : undefined,
    retries: process.env.CI ? 2 : 0,
    // Configure reporters for Azure visibility
    reporter: [
        ['html', { open: 'never' }],
        ['junit', { outputFile: 'results.xml' }] // Highly recommended for Azure native test integration
    ],
});
