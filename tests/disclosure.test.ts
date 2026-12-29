import { describe, it, expect } from 'vitest';
import { render } from 'svelte/server';
import { createRawSnippet } from 'svelte';
import fs from 'node:fs';
import path from 'node:path';
import Disclosure from '$lib/components/display/Disclosure.svelte';

describe('Disclosure', () => {
	it('renders collapsed trigger with proper ARIA attributes by default', () => {
		const { body } = render(Disclosure, {
			props: {
				title: 'Metadata',
				badge: '3',
				children: createRawSnippet(() => ({
					render: () => '<p>Details</p>'
				}))
			}
		});

		expect(body).toContain('<button');
		expect(body).toContain('aria-expanded="false"');
		expect(body).toContain('aria-controls=');
		expect(body).toContain('Metadata');
		expect(body).toContain('3');
		expect(body).not.toContain('role="region"');
		expect(body).not.toContain('Details');
	});

	it('renders expanded region when open is true', () => {
		const { body } = render(Disclosure, {
			props: {
				title: 'Audio',
				open: true,
				children: createRawSnippet(() => ({
					render: () => '<p>Track settings</p>'
				}))
			}
		});

		expect(body).toContain('aria-expanded="true"');
		expect(body).toContain('role="region"');
		expect(body).toContain('aria-labelledby=');
		expect(body).toContain('Track settings');
	});

	it('supports disabled state', () => {
		const { body } = render(Disclosure, {
			props: {
				title: 'Locked',
				disabled: true
			}
		});

		expect(body).toContain('disabled');
		expect(body).toContain('is-disabled');
	});

	it('renders bottom divider by default and omits it when divider is false', () => {
		const withDivider = render(Disclosure, {
			props: {
				title: 'Com divisor'
			}
		});
		expect(withDivider.body).toContain('has-divider');

		const withoutDivider = render(Disclosure, {
			props: {
				title: 'Sem divisor',
				divider: false
			}
		});
		expect(withoutDivider.body).not.toContain('has-divider');
	});

	it('applies slide transition respecting prefers-reduced-motion', () => {
		const source = fs.readFileSync(
			path.resolve('src/lib/components/display/Disclosure.svelte'),
			'utf8'
		);
		expect(source).toContain("import { slide } from 'svelte/transition';");
		expect(source).toContain('prefers-reduced-motion: reduce');
		expect(source).toContain('transition:slide={{ duration: prefersReducedMotion ? 0 : 200 }}');
	});

	it('uses uniform var(--space-xs) padding on trigger and panel', () => {
		const source = fs.readFileSync(
			path.resolve('src/lib/components/display/Disclosure.svelte'),
			'utf8'
		);
		expect(source).toMatch(/\.trigger\s*\{[^}]*padding:\s*var\(--space-xs\);/);
		expect(source).toMatch(/\.panel\s*\{[^}]*padding:\s*var\(--space-xs\);/);
	});

	it('vertically centers label text with Badge and chevron using --leading-none', () => {
		const source = fs.readFileSync(
			path.resolve('src/lib/components/display/Disclosure.svelte'),
			'utf8'
		);
		expect(source).toMatch(/\.label\s*\{[^}]*display:\s*inline-flex;/);
		expect(source).toMatch(/\.label\s*\{[^}]*align-items:\s*center;/);
		expect(source).toMatch(/\.label\s*\{[^}]*line-height:\s*var\(--leading-none\);/);
	});
});
