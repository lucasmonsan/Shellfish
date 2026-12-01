import { describe, it, expect } from 'vitest';
import { render } from 'svelte/server';
import { createRawSnippet } from 'svelte';
import { Heading, Text } from '$lib/index.js';

describe('Typography Primitives (Heading & Text)', () => {
	describe('Heading', () => {
		it('defaults to semantic <h2> with level-mapped lg size and bold weight', () => {
			const result = render(Heading, {
				props: { text: 'Section Title' }
			});

			expect(result.body).toMatch(/<h2\b[^>]*>/);
			expect(result.body).toContain('size-lg');
			expect(result.body).toContain('weight-bold');
			expect(result.body).toContain('color-primary');
			expect(result.body).toContain('leading-tight');
			expect(result.body).toContain('Section Title');
			expect(result.body).toContain('</h2>');
		});

		it('renders h1 through h6 with automatic size presets and allows explicit overrides', () => {
			const expectedSizes = {
				1: '2xl',
				2: 'lg',
				3: 'md',
				4: 'sm',
				5: 'xs',
				6: 'xs'
			} as const;

			for (const level of [1, 2, 3, 4, 5, 6] as const) {
				const res = render(Heading, {
					props: { level, text: `Level ${level}` }
				});
				expect(res.body).toMatch(new RegExp(`<h${level}\\b`));
				expect(res.body).toContain(`size-${expectedSizes[level]}`);
			}

			const custom = render(Heading, {
				props: {
					level: 1,
					size: 'lg',
					weight: 'semibold',
					color: 'accent',
					font: 'mono',
					truncate: true,
					id: 'brand-heading',
					text: 'Shellfish'
				}
			});
			expect(custom.body).toMatch(/<h1\b[^>]*id="brand-heading"/);
			expect(custom.body).toContain('size-lg');
			expect(custom.body).toContain('weight-semibold');
			expect(custom.body).toContain('color-accent');
			expect(custom.body).toContain('font-mono');
			expect(custom.body).toContain('truncate');
		});

		it('supports children snippet and forwards restProps', () => {
			const children = createRawSnippet(() => ({
				render: () => '<span>Rich Heading</span>'
			}));

			const result = render(Heading, {
				props: {
					level: 3,
					'data-testid': 'heading-3',
					children
				}
			});

			expect(result.body).toContain('data-testid="heading-3"');
			expect(result.body).toContain('<span>Rich Heading</span>');
		});
	});

	describe('Text', () => {
		it('defaults to <span> inheriting typography context cleanly', () => {
			const result = render(Text, {
				props: { text: 'Inline copy' }
			});

			expect(result.body).toMatch(/<span\b[^>]*>/);
			expect(result.body).toContain('size-inherit');
			expect(result.body).toContain('weight-inherit');
			expect(result.body).toContain('color-inherit');
			expect(result.body).toContain('font-inherit');
			expect(result.body).toContain('Inline copy');
			expect(result.body).toContain('</span>');
		});

		it('applies smart defaults for as="strong" (semibold) and as="code" (mono)', () => {
			const strongText = render(Text, {
				props: { as: 'strong', text: 'Important' }
			});
			expect(strongText.body).toMatch(/<strong\b/);
			expect(strongText.body).toContain('weight-semibold');

			const codeText = render(Text, {
				props: { as: 'code', text: 'pnpm test' }
			});
			expect(codeText.body).toMatch(/<code\b/);
			expect(codeText.body).toContain('font-mono');
		});

		it('supports label/output for attribute, semantic colors, tabular numbers, uppercase and truncate', () => {
			const labelRes = render(Text, {
				props: {
					as: 'label',
					for: 'vol-input',
					size: 'xs',
					weight: 'bold',
					color: 'secondary',
					transform: 'uppercase',
					text: 'Volume'
				}
			});
			expect(labelRes.body).toMatch(/<label\b[^>]*for="vol-input"/);
			expect(labelRes.body).toContain('size-xs');
			expect(labelRes.body).toContain('weight-bold');
			expect(labelRes.body).toContain('color-secondary');
			expect(labelRes.body).toContain('transform-uppercase');

			const outputRes = render(Text, {
				props: {
					as: 'output',
					for: 'vol-input',
					font: 'mono',
					tabular: true,
					truncate: true,
					color: 'danger',
					'data-testid': 'val-out',
					text: '100%'
				}
			});
			expect(outputRes.body).toMatch(/<output\b[^>]*for="vol-input"/);
			expect(outputRes.body).toContain('font-mono');
			expect(outputRes.body).toContain('tabular');
			expect(outputRes.body).toContain('truncate');
			expect(outputRes.body).toContain('color-danger');
			expect(outputRes.body).toContain('data-testid="val-out"');
		});
	});
});
