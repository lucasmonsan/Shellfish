import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { PALETTE_COLOR_IDS } from '$lib/types/tokens.js';

type Tokens = Record<string, string>;
type Rgba = [number, number, number, number];

const css = fs.readFileSync(path.resolve('src/lib/styles/variables.css'), 'utf8');
const select = fs.readFileSync(path.resolve('src/lib/components/forms/Select.svelte'), 'utf8');

function block(selector: string): Tokens {
	const start = css.indexOf(`${selector} {`);
	const body = css.slice(css.indexOf('{', start) + 1, css.indexOf('\n}', start));
	return Object.fromEntries(
		[...body.matchAll(/^\s*(--[\w-]+)\s*:\s*([^;]+);/gm)].map((m) => [m[1], m[2].trim()])
	);
}

/** Token declarado numa regra de estilo do Select. */
function selectToken(rule: string, property: string): string {
	const body = select.slice(select.indexOf(`\t${rule} {`)).split('}')[0];
	const match = body.match(new RegExp(`\\s${property}: var\\((--[\\w-]+)\\);`));
	return match?.[1] ?? '';
}

function color(name: string, tokens: Tokens): Rgba {
	let value = tokens[name];
	while (value.startsWith('var(')) value = tokens[value.slice(4, -1)];
	if (value.startsWith('#')) {
		const [r, g, b] = [1, 3, 5].map((i) => parseInt(value.slice(i, i + 2), 16));
		return [r, g, b, 1];
	}
	const [r, g, b, a = 1] = value.match(/[\d.]+/g)!.map(Number);
	return [r, g, b, a];
}

function blend(fg: Rgba, bg: Rgba): Rgba {
	const mix = (i: number) => fg[i] * fg[3] + bg[i] * (1 - fg[3]);
	return [mix(0), mix(1), mix(2), 1];
}

function luminance([r, g, b]: Rgba): number {
	const [x, y, z] = [r, g, b].map((c) => {
		const s = c / 255;
		return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
	});
	return 0.2126 * x + 0.7152 * y + 0.0722 * z;
}

function contrast(a: Rgba, b: Rgba): number {
	const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y);
	return (high + 0.05) / (low + 0.05);
}

describe('Select selected option contrast (WCAG AA)', () => {
	const light = block(':root');
	const themes = {
		light,
		dark: { ...light, ...block(":root[data-theme='dark']") }
	};
	const text = selectToken('.select-option.selected', 'color');
	const icon = selectToken('.check-icon', 'color');
	// Fundo do item selecionado, em repouso e sob o ponteiro
	const backgrounds = [
		selectToken('.select-option.selected', 'background-color'),
		selectToken('.select-option.focused:not(:disabled)', 'background-color')
	];

	it('keeps text and icon >= 4.5:1 in both themes and every accent', () => {
		const failures: string[] = [];
		for (const [theme, base] of Object.entries(themes)) {
			for (const accent of [undefined, ...PALETTE_COLOR_IDS]) {
				const tokens = accent
					? { ...base, ...block(`:root[data-theme='dark'][data-accent='${accent}']`) }
					: base;
				const surface = color('--bg-elevated', tokens);
				for (const bg of backgrounds) {
					for (const fg of [text, icon]) {
						const ratio = contrast(color(fg, tokens), blend(color(bg, tokens), surface));
						if (ratio < 4.5) {
							failures.push(`${theme}/${accent ?? 'default'}: ${fg} on ${bg} = ${ratio}`);
						}
					}
				}
			}
		}
		expect(failures).toEqual([]);
	});
});
