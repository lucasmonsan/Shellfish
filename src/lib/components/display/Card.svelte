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
		class: className = '',
		style = '',
		...restProps
	}: CardProps = $props();

	let resolvedPadding = $derived(resolveSpacePadding(padding));
</script>

<article
	class="{variant} align-{align} {shadow ? `shadow-${shadow}` : ''} {className}"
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
