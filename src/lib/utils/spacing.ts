import type { Space, SpacePadding } from '$lib/types/tokens.js';

export interface ResolvedSpacePadding {
	top: string;
	right: string;
	bottom: string;
	left: string;
	css: string;
}

function spaceVar(token: Space): string {
	return `var(--space-${token})`;
}

/**
 * Resolves a CSS-style 1-to-4 Space token padding value into individual side tokens
 * and a valid CSS shorthand string using suite `--space-*` variables.
 */
export function resolveSpacePadding(padding: SpacePadding = 'none'): ResolvedSpacePadding {
	if (!Array.isArray(padding)) {
		const all = spaceVar(padding);
		return { top: all, right: all, bottom: all, left: all, css: all };
	}

	if (padding.length === 2) {
		const [v, h] = padding;
		const top = spaceVar(v);
		const right = spaceVar(h);
		return { top, right, bottom: top, left: right, css: `${top} ${right}` };
	}

	if (padding.length === 3) {
		const [t, h, b] = padding;
		const top = spaceVar(t);
		const right = spaceVar(h);
		const bottom = spaceVar(b);
		return { top, right, bottom, left: right, css: `${top} ${right} ${bottom}` };
	}

	const [t, r, b, l] = padding;
	const top = spaceVar(t);
	const right = spaceVar(r);
	const bottom = spaceVar(b);
	const left = spaceVar(l);
	return { top, right, bottom, left, css: `${top} ${right} ${bottom} ${left}` };
}
