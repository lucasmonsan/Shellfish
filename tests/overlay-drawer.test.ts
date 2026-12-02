import { describe, it, expect } from 'vitest';
import { render } from 'svelte/server';
import { createRawSnippet } from 'svelte';
import fs from 'node:fs';
import path from 'node:path';
import Drawer from '$lib/components/overlay/Drawer.svelte';

describe('Drawer Component', () => {
	it('supports adaptive auto size preset', () => {
		const childrenSnippet = createRawSnippet(() => ({
			render: () => '<p>Conteúdo adaptativo</p>'
		}));

		const result = render(Drawer, {
			props: {
				size: 'auto',
				title: 'Filtros',
				children: childrenSnippet
			}
		});

		expect(result.body).toContain('drawer-dialog');
		expect(result.body).toContain('auto');

		const source = fs.readFileSync(
			path.resolve('src/lib/components/overlay/Drawer.svelte'),
			'utf8'
		);
		expect(source).toMatch(/\.auto\s*\{[^}]*width:\s*fit-content;/s);
	});
});
