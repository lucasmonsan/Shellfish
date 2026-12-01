import { describe, it, expect } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { page } from 'vitest/browser';
import AppShellDynamicFixture from './AppShellDynamicFixture.svelte';

describe('AppShell Overflow Fade Browser Behavior', () => {
	it('activates scroll-fade--bottom when children grow asynchronously/dynamically without scrolling', async () => {
		const { container } = render(AppShellDynamicFixture);

		const toggleBtn = page.getByTestId('toggle-overflow');
		await expect.element(toggleBtn).toBeVisible();

		const bottomFade = container.querySelector('.scroll-fade--bottom');
		expect(bottomFade).not.toBeNull();
		await expect.poll(() => bottomFade?.classList.contains('is-active')).toBe(false);

		// Expand child height beyond viewport without scrolling
		await toggleBtn.click();
		await expect.poll(() => bottomFade?.classList.contains('is-active')).toBe(true);

		// Shrink child height back inside viewport
		await toggleBtn.click();
		await expect.poll(() => bottomFade?.classList.contains('is-active')).toBe(false);
	});
});
