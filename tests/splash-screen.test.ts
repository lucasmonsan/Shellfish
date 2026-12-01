import { describe, it, expect } from 'vitest';
import { render } from 'svelte/server';
import { createRawSnippet } from 'svelte';
import { SplashScreen } from '$lib/index.js';

describe('SplashScreen Feedback Primitive', () => {
	it('renders fullscreen SSR overlay with role="status", appName, subtitle, logo, spinner and footerText', () => {
		const result = render(SplashScreen, {
			props: {
				appName: 'Tucando',
				subtitle: 'Preparando áudio',
				logoSrc: '/brand/tucando.svg',
				logoAlt: 'Logo Tucando',
				footerText: 'v1.0.0'
			}
		});

		expect(result.body).toContain('splash-screen');
		expect(result.body).toContain('role="status"');
		expect(result.body).toContain('aria-live="polite"');
		expect(result.body).toContain('aria-busy="true"');
		expect(result.body).toContain('aria-label="Tucando"');
		expect(result.body).toMatch(/<p[^>]*class="[^"]*\bsplash-title\b/);
		expect(result.body).toContain('Tucando');
		expect(result.body).toMatch(/<p[^>]*class="[^"]*\bsplash-subtitle\b/);
		expect(result.body).toContain('Preparando áudio');
		expect(result.body).toContain('class="splash-logo');
		expect(result.body).toContain('src="/brand/tucando.svg"');
		expect(result.body).toContain('alt="Logo Tucando"');
		expect(result.body).toContain('splash-spinner');
		expect(result.body).toContain('spinner');
		expect(result.body).toMatch(/<p[^>]*class="[^"]*\bsplash-footer\b/);
		expect(result.body).toContain('v1.0.0');
		expect(result.body).not.toContain('is-fading-out');
	});

	it('defaults logoAlt to appName and hides optional regions when omitted or showSpinner=false', () => {
		const result = render(SplashScreen, {
			props: {
				appName: 'Monsan',
				logoSrc: '/logo.png',
				showSpinner: false
			}
		});

		expect(result.body).toContain('alt="Monsan"');
		expect(result.body).not.toContain('splash-subtitle');
		expect(result.body).not.toContain('splash-spinner');
		expect(result.body).not.toContain('splash-footer');
	});

	it('replaces default body content with custom children snippet while preserving optional footerText', () => {
		const customBody = createRawSnippet(() => ({
			render: () => '<span data-testid="custom-splash-body">Custom Body</span>'
		}));

		const result = render(SplashScreen, {
			props: {
				appName: 'Owlth',
				footerText: 'Monsan Suite',
				children: customBody
			}
		});

		expect(result.body).toContain('data-testid="custom-splash-body"');
		expect(result.body).toContain('Custom Body');
		expect(result.body).not.toContain('splash-title');
		expect(result.body).not.toContain('splash-spinner');
		expect(result.body).toContain('Monsan Suite');
	});

	it('forwards custom class and native HTML attributes via restProps', () => {
		const result = render(SplashScreen, {
			props: {
				appName: 'Koalify',
				id: 'boot-splash',
				'data-testid': 'splash-root',
				class: 'custom-splash'
			}
		});

		expect(result.body).toContain('id="boot-splash"');
		expect(result.body).toContain('data-testid="splash-root"');
		expect(result.body).toContain('splash-screen custom-splash');
	});
});
