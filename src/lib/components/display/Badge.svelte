<script lang="ts">
	import type { BadgeProps } from '$lib/types/display.js';

	let {
		children,
		label,
		variant = 'secondary',
		palette,
		size = 'md',
		square = false,
		class: className = '',
		...restProps
	}: BadgeProps = $props();

	let resolvedVariant = $derived(variant === 'error' ? 'danger' : variant);
</script>

<span
	class="{resolvedVariant} {size} {palette ? `palette-${palette}` : ''} {className}"
	class:square
	class:has-palette={Boolean(palette)}
	{...restProps}
>
	{#if children}
		{@render children()}
	{:else if label}
		{label}
	{/if}
</span>

<style>
	span {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		box-sizing: border-box;
		flex-shrink: 0;
		white-space: nowrap;
		font-family: var(--font-sans);
		font-weight: 700;
		line-height: var(--leading-none);
		border-radius: var(--radius-xs);
		border: var(--border-width) solid var(--border-color);
	}

	span :global(svg) {
		flex-shrink: 0;
	}

	.sm {
		font-size: var(--text-xxs);
		padding: var(--space-xxs) var(--space-xs);
		gap: var(--space-xxs);
	}

	.md {
		font-size: var(--text-xs);
		padding: var(--space-xs) var(--space-sm);
		gap: var(--space-xs);
	}

	.square {
		aspect-ratio: 1 / 1;
		padding: var(--space-xs);
	}

	.sm.square {
		padding: var(--space-xxs);
	}

	.md.square {
		padding: var(--space-xs);
	}

	.primary {
		background-color: var(--color-primary);
		color: var(--color-primary-contrast);
	}

	.secondary {
		background-color: var(--bg-secondary);
		color: var(--text-primary);
	}

	.outline {
		background-color: transparent;
		color: var(--color-outline);
		border-color: var(--color-outline);
	}

	.ghost {
		background-color: transparent;
		color: var(--text-secondary);
		border-color: transparent;
	}

	.danger {
		background-color: var(--color-danger);
		color: var(--color-on-solid);
	}

	.warning {
		background-color: var(--color-warning);
		color: var(--color-warning-contrast);
	}

	.success {
		background-color: var(--color-success);
		color: var(--color-on-solid);
	}

	.palette-terracotta {
		--badge-base: var(--palette-terracotta);
		--badge-subtle: var(--palette-terracotta-subtle);
		--badge-border: var(--palette-terracotta-border);
		--badge-text: var(--palette-terracotta-text);
		--badge-on-solid: var(--palette-terracotta-on-solid);
	}

	.palette-amber {
		--badge-base: var(--palette-amber);
		--badge-subtle: var(--palette-amber-subtle);
		--badge-border: var(--palette-amber-border);
		--badge-text: var(--palette-amber-text);
		--badge-on-solid: var(--palette-amber-on-solid);
	}

	.palette-gold {
		--badge-base: var(--palette-gold);
		--badge-subtle: var(--palette-gold-subtle);
		--badge-border: var(--palette-gold-border);
		--badge-text: var(--palette-gold-text);
		--badge-on-solid: var(--palette-gold-on-solid);
	}

	.palette-olive {
		--badge-base: var(--palette-olive);
		--badge-subtle: var(--palette-olive-subtle);
		--badge-border: var(--palette-olive-border);
		--badge-text: var(--palette-olive-text);
		--badge-on-solid: var(--palette-olive-on-solid);
	}

	.palette-emerald {
		--badge-base: var(--palette-emerald);
		--badge-subtle: var(--palette-emerald-subtle);
		--badge-border: var(--palette-emerald-border);
		--badge-text: var(--palette-emerald-text);
		--badge-on-solid: var(--palette-emerald-on-solid);
	}

	.palette-celadon {
		--badge-base: var(--palette-celadon);
		--badge-subtle: var(--palette-celadon-subtle);
		--badge-border: var(--palette-celadon-border);
		--badge-text: var(--palette-celadon-text);
		--badge-on-solid: var(--palette-celadon-on-solid);
	}

	.palette-cobalt {
		--badge-base: var(--palette-cobalt);
		--badge-subtle: var(--palette-cobalt-subtle);
		--badge-border: var(--palette-cobalt-border);
		--badge-text: var(--palette-cobalt-text);
		--badge-on-solid: var(--palette-cobalt-on-solid);
	}

	.palette-indigo {
		--badge-base: var(--palette-indigo);
		--badge-subtle: var(--palette-indigo-subtle);
		--badge-border: var(--palette-indigo-border);
		--badge-text: var(--palette-indigo-text);
		--badge-on-solid: var(--palette-indigo-on-solid);
	}

	.palette-plum {
		--badge-base: var(--palette-plum);
		--badge-subtle: var(--palette-plum-subtle);
		--badge-border: var(--palette-plum-border);
		--badge-text: var(--palette-plum-text);
		--badge-on-solid: var(--palette-plum-on-solid);
	}

	.palette-crimson {
		--badge-base: var(--palette-crimson);
		--badge-subtle: var(--palette-crimson-subtle);
		--badge-border: var(--palette-crimson-border);
		--badge-text: var(--palette-crimson-text);
		--badge-on-solid: var(--palette-crimson-on-solid);
	}

	.palette-slate {
		--badge-base: var(--palette-slate);
		--badge-subtle: var(--palette-slate-subtle);
		--badge-border: var(--palette-slate-border);
		--badge-text: var(--palette-slate-text);
		--badge-on-solid: var(--palette-slate-on-solid);
	}

	.has-palette {
		background-color: var(--badge-subtle);
		color: var(--badge-text);
		border-color: var(--badge-border);
	}

	.has-palette.primary {
		background-color: var(--badge-base);
		color: var(--badge-on-solid);
		border-color: var(--badge-base);
	}

	.has-palette.outline {
		background-color: transparent;
		color: var(--badge-text);
		border-color: var(--badge-text);
	}
</style>
