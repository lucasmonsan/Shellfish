<script lang="ts">
	import type { CardProps } from '$lib/types/display.js';
	import { resolveSpacePadding } from '$lib/utils/spacing.js';

	let {
		children,
		variant = 'elevated',
		padding = 'lg',
		gap = 'sm',
		align = 'stretch',
		shadow,
		palette,
		class: className = '',
		style = '',
		...restProps
	}: CardProps = $props();

	let resolvedPadding = $derived(resolveSpacePadding(padding));
</script>

<article
	class="{variant} align-{align} {shadow ? `shadow-${shadow}` : ''} {palette
		? `palette-${palette}`
		: ''} {className}"
	class:has-palette={Boolean(palette)}
	style="--card-pad: {resolvedPadding.css}; --card-gap: var(--space-{gap}); {style}"
	{...restProps}
>
	{#if children}
		{@render children()}
	{/if}
</article>

<style>
	article {
		display: flex;
		flex-direction: column;
		gap: var(--card-gap, var(--space-sm));
		padding: var(--card-pad, var(--space-lg));
		border: var(--border-width) solid var(--border-color);
		border-radius: var(--radius-xs);
		box-sizing: border-box;
		color: var(--text-primary);
		transition:
			background-color var(--transition-fast),
			border-color var(--transition-fast);
	}

	.elevated {
		background-color: var(--bg-elevated);
		box-shadow: var(--shadow-sm);
	}

	.primary {
		background-color: var(--bg-primary);
	}

	.secondary {
		background-color: var(--bg-secondary);
	}

	.outlined {
		background-color: transparent;
	}

	.palette-terracotta {
		--card-palette-subtle: var(--palette-terracotta-subtle);
		--card-palette-border: var(--palette-terracotta-border);
	}

	.palette-amber {
		--card-palette-subtle: var(--palette-amber-subtle);
		--card-palette-border: var(--palette-amber-border);
	}

	.palette-gold {
		--card-palette-subtle: var(--palette-gold-subtle);
		--card-palette-border: var(--palette-gold-border);
	}

	.palette-olive {
		--card-palette-subtle: var(--palette-olive-subtle);
		--card-palette-border: var(--palette-olive-border);
	}

	.palette-emerald {
		--card-palette-subtle: var(--palette-emerald-subtle);
		--card-palette-border: var(--palette-emerald-border);
	}

	.palette-celadon {
		--card-palette-subtle: var(--palette-celadon-subtle);
		--card-palette-border: var(--palette-celadon-border);
	}

	.palette-cobalt {
		--card-palette-subtle: var(--palette-cobalt-subtle);
		--card-palette-border: var(--palette-cobalt-border);
	}

	.palette-indigo {
		--card-palette-subtle: var(--palette-indigo-subtle);
		--card-palette-border: var(--palette-indigo-border);
	}

	.palette-plum {
		--card-palette-subtle: var(--palette-plum-subtle);
		--card-palette-border: var(--palette-plum-border);
	}

	.palette-crimson {
		--card-palette-subtle: var(--palette-crimson-subtle);
		--card-palette-border: var(--palette-crimson-border);
	}

	.palette-slate {
		--card-palette-subtle: var(--palette-slate-subtle);
		--card-palette-border: var(--palette-slate-border);
	}

	.has-palette {
		background-color: var(--card-palette-subtle);
		border-color: var(--card-palette-border);
		color: var(--text-primary);
	}

	.shadow-none {
		box-shadow: var(--shadow-none);
	}

	.shadow-sm {
		box-shadow: var(--shadow-sm);
	}

	.shadow-md {
		box-shadow: var(--shadow-md);
	}

	.shadow-lg {
		box-shadow: var(--shadow-lg);
	}

	.shadow-border {
		box-shadow: var(--shadow-border);
	}

	.align-start {
		align-items: flex-start;
	}

	.align-center {
		align-items: center;
	}

	.align-end {
		align-items: flex-end;
	}

	.align-stretch {
		align-items: stretch;
	}

	@media (prefers-reduced-motion: reduce) {
		article {
			transition: none;
		}
	}
</style>
