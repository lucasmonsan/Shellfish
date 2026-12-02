import { describe, it, expect } from 'vitest';
import { render } from 'svelte/server';
import fs from 'node:fs';
import path from 'node:path';
import AppShell from '$lib/components/layout/AppShell.svelte';
import { createRawSnippet } from 'svelte';

describe('AppShell Component', () => {
	it('renders semantic <main> region with children', () => {
		const childrenSnippet = createRawSnippet(() => ({
			render: () => '<p id="test-content">Conteúdo Principal</p>'
		}));

		const result = render(AppShell, {
			props: {
				children: childrenSnippet
			}
		});

		expect(result.body).toMatch(/<main[^>]*>/);
		expect(result.body).toContain('app-shell-content');
		expect(result.body).not.toContain('shell-main');
		expect(result.body).toContain('id="test-content"');
		expect(result.body).toContain('Conteúdo Principal');
	});

	it('renders semantic <header> when top snippet is provided', () => {
		const childrenSnippet = createRawSnippet(() => ({
			render: () => '<p>Conteúdo</p>'
		}));
		const topSnippet = createRawSnippet(() => ({
			render: () => '<nav id="test-nav">Barra Superior</nav>'
		}));

		const result = render(AppShell, {
			props: {
				children: childrenSnippet,
				top: topSnippet
			}
		});

		expect(result.body).toMatch(/<header[^>]*>/);
		expect(result.body).not.toContain('shell-top');
		expect(result.body).toContain('id="test-nav"');
	});

	it('renders semantic <footer> when bottom snippet is provided', () => {
		const childrenSnippet = createRawSnippet(() => ({
			render: () => '<p>Conteúdo</p>'
		}));
		const bottomSnippet = createRawSnippet(() => ({
			render: () => '<div id="test-footer">Rodapé da Aplicação</div>'
		}));

		const result = render(AppShell, {
			props: {
				children: childrenSnippet,
				bottom: bottomSnippet
			}
		});

		expect(result.body).toMatch(/<footer[^>]*>/);
		expect(result.body).not.toContain('shell-bottom');
		expect(result.body).toContain('id="test-footer"');
	});

	it('includes scroll-fade indicators by default', () => {
		const childrenSnippet = createRawSnippet(() => ({
			render: () => '<p>Conteúdo</p>'
		}));

		const result = render(AppShell, {
			props: {
				children: childrenSnippet
			}
		});

		expect(result.body).toContain('scroll-fade--top');
		expect(result.body).toContain('scroll-fade--bottom');
	});

	it('disables scroll-fade indicators when scrollFades={false}', () => {
		const childrenSnippet = createRawSnippet(() => ({
			render: () => '<p>Conteúdo</p>'
		}));

		const result = render(AppShell, {
			props: {
				children: childrenSnippet,
				scrollFades: false
			}
		});

		expect(result.body).not.toContain('scroll-fade');
	});

	it('supports granular control with scrollFadeTop and scrollFadeBottom', () => {
		const childrenSnippet = createRawSnippet(() => ({
			render: () => '<p>Conteúdo</p>'
		}));

		const topOnly = render(AppShell, {
			props: {
				children: childrenSnippet,
				scrollFadeTop: true,
				scrollFadeBottom: false
			}
		});
		expect(topOnly.body).toContain('scroll-fade--top');
		expect(topOnly.body).not.toContain('scroll-fade--bottom');

		const bottomOnly = render(AppShell, {
			props: {
				children: childrenSnippet,
				scrollFadeTop: false,
				scrollFadeBottom: true
			}
		});
		expect(bottomOnly.body).not.toContain('scroll-fade--top');
		expect(bottomOnly.body).toContain('scroll-fade--bottom');

		const overrideInherit = render(AppShell, {
			props: {
				children: childrenSnippet,
				scrollFades: true,
				scrollFadeTop: false
			}
		});
		expect(overrideInherit.body).not.toContain('scroll-fade--top');
		expect(overrideInherit.body).toContain('scroll-fade--bottom');
	});

	it('differentiates header and footer surfaces from scrollable main using shell bar tokens', () => {
		const source = fs.readFileSync(
			path.resolve('src/lib/components/layout/AppShell.svelte'),
			'utf8'
		);
		expect(source).toMatch(
			/header\s*\{[^}]*var\(--backdrop-shell-bar\)[^}]*var\(--border-strong\)[^}]*var\(--shadow-sm\)/s
		);
		expect(source).toMatch(
			/footer\s*\{[^}]*var\(--backdrop-shell-bar\)[^}]*var\(--border-strong\)[^}]*var\(--shadow-sm\)/s
		);

		const variables = fs.readFileSync(path.resolve('src/lib/styles/variables.css'), 'utf8');
		expect(variables).toContain('--bg-shell-bar:');
		expect(variables).toContain('--backdrop-shell-bar:');
		expect(variables).toContain('--backdrop-shell-bar: var(--bg-shell-bar) !important;');
		expect(variables).toContain('@media (prefers-reduced-transparency: reduce)');
	});
});
