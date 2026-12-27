import { describe, it, expect } from 'vitest';
import { render } from 'svelte/server';
import { createRawSnippet } from 'svelte';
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
});
