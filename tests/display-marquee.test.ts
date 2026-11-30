import { describe, it, expect } from 'vitest';
import { render } from 'svelte/server';
import { createRawSnippet } from 'svelte';
import { Marquee } from '$lib/index.js';

describe('Marquee Display Primitive', () => {
	it('renders inline fit-content <span> by default without forcing block width', () => {
		const result = render(Marquee, {
			props: {
				text: 'Djavan',
				size: 'xs',
				color: 'secondary'
			}
		});

		expect(result.body).toContain('<span');
		expect(result.body).toContain('marquee size-xs weight-inherit color-secondary leading-normal');
		expect(result.body).not.toContain('block');
		expect(result.body).toContain('Djavan');
	});

	it('supports semantic tag (strong, p, div), block mode, typography tokens, and explicit title', () => {
		const result = render(Marquee, {
			props: {
				tag: 'strong',
				block: true,
				size: 'sm',
				weight: 'bold',
				color: 'primary',
				leading: 'tight',
				text: 'Construção (Remasterizada)',
				title: 'Faixa completa: Construção'
			}
		});

		expect(result.body).toContain('<strong');
		expect(result.body).toContain('block');
		expect(result.body).toContain('size-sm');
		expect(result.body).toContain('weight-bold');
		expect(result.body).toContain('color-primary');
		expect(result.body).toContain('leading-tight');
		expect(result.body).toContain('title="Faixa completa: Construção"');
		expect(result.body).toContain('Construção (Remasterizada)');
	});

	it('supports custom children snippet and forwards restProps', () => {
		const childSnippet = createRawSnippet(() => ({
			render: () => '<em class="feat-artist">part. Milton Nascimento</em>'
		}));

		const result = render(Marquee, {
			props: {
				children: childSnippet,
				'data-testid': 'artist-marquee'
			}
		});

		expect(result.body).toContain('feat-artist');
		expect(result.body).toContain('part. Milton Nascimento');
		expect(result.body).toContain('data-testid="artist-marquee"');
	});
});
