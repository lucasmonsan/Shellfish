<script lang="ts">
	import type { TextProps } from '$lib/types/display.js';

	let {
		text,
		children,
		as = 'span',
		size = 'inherit',
		weight,
		color = 'inherit',
		font,
		leading = 'inherit',
		align = 'inherit',
		transform = 'none',
		truncate = false,
		tabular = false,
		for: htmlFor,
		class: className = '',
		style = '',
		...restProps
	}: TextProps = $props();

	let resolvedWeight = $derived(weight ?? (as === 'strong' ? 'semibold' : 'inherit'));
	let resolvedFont = $derived(font ?? (as === 'code' ? 'mono' : 'inherit'));
</script>

<svelte:element
	this={as}
	for={htmlFor}
	class="text size-{size} weight-{resolvedWeight} color-{color} font-{resolvedFont} leading-{leading} align-{align} transform-{transform} {className}"
	class:truncate
	class:tabular
	{style}
	{...restProps}
>
	{#if children}
		{@render children()}
	{:else if text !== undefined}
		{text}
	{/if}
</svelte:element>

<style>
	.text {
		margin: 0;
		box-sizing: border-box;
	}

	.truncate {
		display: block;
		max-width: 100%;
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.tabular {
		font-variant-numeric: tabular-nums;
	}

	/* Escala Tipográfica */
	.size-inherit {
		font-size: inherit;
	}
	.size-xxs {
		font-size: var(--text-xxs);
	}
	.size-xs {
		font-size: var(--text-xs);
	}
	.size-sm {
		font-size: var(--text-sm);
	}
	.size-md {
		font-size: var(--text-md);
	}
	.size-lg {
		font-size: var(--text-lg);
	}
	.size-xl {
		font-size: var(--text-xl);
	}
	.size-2xl {
		font-size: var(--text-2xl);
	}
	.size-3xl {
		font-size: var(--text-3xl);
	}

	/* Pesos */
	.weight-inherit {
		font-weight: inherit;
	}
	.weight-normal {
		font-weight: 400;
	}
	.weight-medium {
		font-weight: 500;
	}
	.weight-semibold {
		font-weight: 600;
	}
	.weight-bold {
		font-weight: 700;
	}

	/* Cores Semânticas */
	.color-inherit {
		color: inherit;
	}
	.color-primary {
		color: var(--text-primary);
	}
	.color-secondary {
		color: var(--text-secondary);
	}
	.color-muted {
		color: var(--text-muted);
	}
	.color-accent {
		color: var(--color-primary);
	}
	.color-danger {
		color: var(--color-danger-text, var(--color-danger));
	}
	.color-success {
		color: var(--color-success);
	}
	.color-warning {
		color: var(--color-warning);
	}
	.color-info {
		color: var(--color-info);
	}
	.color-on-solid {
		color: var(--color-on-solid);
	}

	/* Famílias de Fonte */
	.font-inherit {
		font-family: inherit;
	}
	.font-sans {
		font-family: var(--font-sans);
	}
	.font-mono {
		font-family: var(--font-mono);
	}

	/* Altura de Linha */
	.leading-inherit {
		line-height: inherit;
	}
	.leading-none {
		line-height: var(--leading-none);
	}
	.leading-tight {
		line-height: var(--leading-tight);
	}
	.leading-normal {
		line-height: var(--leading-normal);
	}
	.leading-relaxed {
		line-height: var(--leading-relaxed);
	}

	/* Alinhamento */
	.align-inherit {
		text-align: inherit;
	}
	.align-start {
		text-align: start;
	}
	.align-center {
		text-align: center;
	}
	.align-end {
		text-align: end;
	}
	.align-justify {
		text-align: justify;
	}

	/* Transformação */
	.transform-none {
		text-transform: none;
	}
	.transform-uppercase {
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}
	.transform-lowercase {
		text-transform: lowercase;
	}
	.transform-capitalize {
		text-transform: capitalize;
	}
</style>
