import { describe, it, expect } from 'vitest';
import { render } from 'svelte/server';
import { createRawSnippet } from 'svelte';
import fs from 'node:fs';
import path from 'node:path';
import Modal from '$lib/components/overlay/Modal.svelte';

function listSvelteFiles(dir: string): string[] {
	const entries = fs.readdirSync(dir, { withFileTypes: true });
	const files: string[] = [];
	for (const entry of entries) {
		const fullPath = path.join(dir, entry.name);
		if (entry.isDirectory()) {
			files.push(...listSvelteFiles(fullPath));
		} else if (entry.name.endsWith('.svelte')) {
			files.push(fullPath);
		}
	}
	return files;
}

describe('Modal & Performance Tokens', () => {
	it('removes backdrop-filter from all Shellfish components', () => {
		const componentFiles = listSvelteFiles(path.resolve('src/lib/components'));
		for (const file of componentFiles) {
			const source = fs.readFileSync(file, 'utf8');
			expect(source, `${file} should not use backdrop-filter`).not.toContain('backdrop-filter:');
		}
	});

	it('defines solid surface tokens and non-blur overlay tokens in variables.css', () => {
		const variables = fs.readFileSync(path.resolve('src/lib/styles/variables.css'), 'utf8');
		expect(variables).toContain('--blur-surface: none;');
		expect(variables).toContain('--blur-overlay: none;');
		expect(variables).toContain('--backdrop-surface: var(--bg-primary);');
		expect(variables).toContain('--backdrop-elevated: var(--bg-elevated);');
		expect(variables).toContain('--backdrop-shell-bar: var(--bg-shell-bar);');
		expect(variables).toContain('--bg-overlay: rgba(45, 36, 34, 0.56);');
		expect(variables).toContain('--bg-overlay: rgba(18, 14, 13, 0.72);');
	});

	it('supports visualViewport tracking and focusin scroll into view in Modal.svelte', () => {
		const childrenSnippet = createRawSnippet(() => ({
			render: () => '<input type="text" aria-label="Nome" />'
		}));

		const result = render(Modal, {
			props: {
				title: 'Editar item',
				children: childrenSnippet
			}
		});

		expect(result.body).toContain('modal-dialog');
		expect(result.body).toContain('modal-body');

		const source = fs.readFileSync(path.resolve('src/lib/components/overlay/Modal.svelte'), 'utf8');
		expect(source).toContain('window.visualViewport');
		expect(source).toContain('--modal-vv-top');
		expect(source).toContain('--modal-vv-bottom');
		expect(source).toContain('--modal-vv-height');
		expect(source).toContain('onfocusin={handleFocusIn}');
		expect(source).toContain("scrollIntoView({ block: 'nearest', inline: 'nearest' })");
		expect(source).toContain("vv?.removeEventListener('resize'");
		expect(source).toContain("vv?.removeEventListener('scroll'");
		expect(source).toContain(
			'max-height: calc(var(--modal-vv-height, 100dvh) - var(--space-2xl) * 2);'
		);
		expect(source).toContain('.modal-dialog.fixed-height:not(.full)');

		const fixedResult = render(Modal, {
			props: {
				title: 'Lista filtrável',
				fixedHeight: true,
				scrollable: true,
				children: childrenSnippet
			}
		});
		expect(fixedResult.body).toContain('fixed-height');
		expect(fixedResult.body).toContain('scrollable');
	});
});
