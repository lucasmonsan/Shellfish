import { readdirSync, readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';
import { ICON_GROUPS } from '../src/routes/icon-groups.js';

const files = readdirSync('src/lib/components/icons')
	.filter((file) => file.endsWith('.svelte'))
	.map((file) => file.replace('.svelte', ''))
	.sort();
const grouped = ICON_GROUPS.flatMap((group): string[] => [...group.icons]).sort();

describe('Catalog icon groups', () => {
	it('places every icon in exactly one group', () => {
		expect(grouped).toEqual(files);
	});

	it('renders every icon in the catalog', () => {
		const page = readFileSync('src/routes/+page.svelte', 'utf8');
		const listed = [...page.matchAll(/name: '(\w+)', component:/g)].map((match) => match[1]).sort();

		expect(listed).toEqual(files);
	});
});
