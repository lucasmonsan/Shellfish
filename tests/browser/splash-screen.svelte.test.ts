import { describe, it, expect } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { page } from 'vitest/browser';
import SplashScreenFixture from './SplashScreenFixture.svelte';

describe('SplashScreen Lifecycle Browser Behavior', () => {
	it('holds visibility while loading=true past minDuration and unmounts after loading becomes false', async () => {
		render(SplashScreenFixture);

		const overlay = page.getByTestId('splash-overlay');
		await expect.element(overlay).toBeVisible();

		// Wait past minDuration (100ms): splash must stay mounted because loading=true
		await new Promise((r) => setTimeout(r, 180));
		await expect.element(overlay).toBeVisible();

		// Release loading
		const finishBtn = page.getByTestId('finish-loading');
		await finishBtn.click({ force: true });

		// Wait for fade-out transition (250ms) and DOM removal
		await new Promise((r) => setTimeout(r, 350));
		await expect.element(overlay).not.toBeInTheDocument();
	});
});
