import { defineConfig } from 'vitest/config';
import { playwright } from '@vitest/browser-playwright';
import { sveltekit } from '@sveltejs/kit/vite';

export default defineConfig({
	server: {
		port: 4401,
		host: true
	},
	preview: {
		port: 4401,
		host: true
	},
	plugins: [sveltekit()],
	test: {
		expect: { requireAssertions: true },
		projects: [
			{
				extends: './vite.config.ts',
				test: {
					name: 'client',
					setupFiles: ['./tests/browser/setup.ts'],
					browser: {
						enabled: true,
						provider: playwright(),
						instances: [{ browser: 'chromium', headless: true }]
					},
					include: [
						'tests/browser/**/*.{test,spec}.{js,ts}',
						'src/**/*.svelte.{test,spec}.{js,ts}'
					],
					exclude: ['src/lib/server/**']
				}
			},

			{
				extends: './vite.config.ts',
				test: {
					name: 'unit',
					environment: 'node',
					include: ['tests/**/*.{test,spec}.{js,ts}', 'src/**/*.{test,spec}.{js,ts}'],
					exclude: ['tests/browser/**', 'src/**/*.svelte.{test,spec}.{js,ts}']
				}
			}
		]
	}
});
