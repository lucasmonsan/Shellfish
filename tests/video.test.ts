import { describe, it, expect } from 'vitest';
import { render } from 'svelte/server';
import { createRawSnippet } from 'svelte';
import { Video } from '$lib/index.js';

describe('Video Display Primitive', () => {
	it('renders <video> with default attributes, object-fit, aspect ratio, and sources', () => {
		const result = render(Video, {
			props: {
				src: 'https://example.com/demo.mp4',
				webmSrc: 'https://example.com/demo.webm',
				poster: 'https://example.com/poster.jpg',
				ariaLabel: 'Demonstração do movimento'
			}
		});

		expect(result.body).toContain('sf-video');
		expect(result.body).toContain('radius-xs');
		expect(result.body).toContain('aspect-ratio: 16/9');
		expect(result.body).toContain('<video');
		expect(result.body).toContain('poster="https://example.com/poster.jpg"');
		expect(result.body).toContain('playsinline');
		expect(result.body).toContain('muted');
		expect(result.body).toContain('preload="metadata"');
		expect(result.body).toContain('object-fit: cover');
		expect(result.body).toContain('aria-label="Demonstração do movimento"');
		expect(result.body).toContain('src="https://example.com/demo.webm"');
		expect(result.body).toContain('type="video/webm"');
		expect(result.body).toContain('src="https://example.com/demo.mp4"');
		expect(result.body).toContain('<track kind="captions"');
	});

	it('renders optional playback flags (autoplay, loop, controls, preload, fit, bordered)', () => {
		const result = render(Video, {
			props: {
				src: 'https://example.com/clip.mp4',
				fit: 'contain',
				aspectRatio: '9/16',
				radius: 'sm',
				bordered: true,
				autoplay: true,
				loop: true,
				controls: true,
				preload: 'none'
			}
		});

		expect(result.body).toContain('radius-sm');
		expect(result.body).toContain('bordered');
		expect(result.body).toContain('aspect-ratio: 9/16');
		expect(result.body).toContain('object-fit: contain');
		expect(result.body).toContain('autoplay');
		expect(result.body).toContain('loop');
		expect(result.body).toContain('controls');
		expect(result.body).toContain('preload="none"');
	});

	it('omits aspect-ratio inline style when aspectRatio is auto', () => {
		const result = render(Video, {
			props: {
				src: 'https://example.com/auto.mp4',
				aspectRatio: 'auto'
			}
		});

		expect(result.body).not.toContain('aspect-ratio:');
	});

	it('renders localized default fallback when src and webmSrc are missing', () => {
		const result = render(Video, {
			props: {
				src: null,
				bordered: true
			}
		});

		expect(result.body).not.toContain('<video');
		expect(result.body).toContain('fallback');
		expect(result.body).toContain('role="img"');
		expect(result.body).toContain('Sem vídeo');
	});

	it('renders custom string fallback and snippet fallback', () => {
		const stringResult = render(Video, {
			props: {
				fallback: 'Vídeo indisponível'
			}
		});

		expect(stringResult.body).toContain('fallback-text');
		expect(stringResult.body).toContain('Vídeo indisponível');
		expect(stringResult.body).toContain('aria-label="Vídeo indisponível"');

		const fallbackSnippet = createRawSnippet(() => ({
			render: () => '<span class="custom-video-fallback">Sem mídia</span>'
		}));

		const snippetResult = render(Video, {
			props: {
				fallback: fallbackSnippet
			}
		});

		expect(snippetResult.body).toContain('<span class="custom-video-fallback">Sem mídia</span>');
	});

	it('supports all strict square radius tokens (none, xs, sm)', () => {
		for (const radius of ['none', 'xs', 'sm'] as const) {
			const result = render(Video, {
				props: {
					radius,
					src: 'https://example.com/clip.mp4'
				}
			});
			expect(result.body).toContain(`radius-${radius}`);
		}
	});
});
