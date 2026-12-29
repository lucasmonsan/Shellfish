<script lang="ts">
	import { slide } from 'svelte/transition';
	import type { DisclosureProps } from '$lib/types/display.js';
	import Badge from './Badge.svelte';
	import ChevronRight from '../icons/ChevronRight.svelte';

	let {
		title,
		summary,
		badge,
		open = $bindable(false),
		disabled = false,
		divider = true,
		children,
		ontoggle,
		class: className = '',
		...restProps
	}: DisclosureProps = $props();

	const uid = $props.id();
	const triggerId = $derived(`${uid}-trigger`);
	const panelId = $derived(`${uid}-panel`);
	let prefersReducedMotion = $state(false);

	$effect(() => {
		if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		prefersReducedMotion = mq.matches;

		function handleChange(event: MediaQueryListEvent) {
			prefersReducedMotion = event.matches;
		}

		mq.addEventListener('change', handleChange);
		return () => mq.removeEventListener('change', handleChange);
	});

	function handleToggle() {
		if (disabled) return;
		open = !open;
		ontoggle?.(open);
	}
</script>

<div
	class="disclosure {className}"
	class:has-divider={divider}
	class:is-open={open}
	class:is-disabled={disabled}
	{...restProps}
>
	<button
		type="button"
		id={triggerId}
		class="trigger"
		aria-expanded={open}
		aria-controls={panelId}
		{disabled}
		onclick={handleToggle}
	>
		<span class="label">
			{#if summary}
				{@render summary()}
			{:else if title}
				{title}
			{/if}
		</span>
		{#if badge}
			<Badge size="sm" variant="secondary" label={badge} />
		{/if}
		<span class="chevron" class:rotated={open} aria-hidden="true">
			<ChevronRight size={16} />
		</span>
	</button>

	{#if open}
		<div
			id={panelId}
			class="panel"
			role="region"
			aria-labelledby={triggerId}
			transition:slide={{ duration: prefersReducedMotion ? 0 : 200 }}
		>
			{@render children?.()}
		</div>
	{/if}
</div>

<style>
	.disclosure {
		display: flex;
		flex-direction: column;
		width: 100%;
		box-sizing: border-box;
	}

	.disclosure.has-divider {
		border-bottom: var(--border-width) solid var(--border-subtle);
	}

	.trigger {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-xs);
		width: 100%;
		min-height: var(--control-height-sm);
		padding: var(--space-xs);
		box-sizing: border-box;
		background: transparent;
		border: 0;
		border-radius: var(--radius-xs);
		color: var(--text-secondary);
		font-family: var(--font-sans);
		font-size: var(--text-sm);
		font-weight: 700;
		line-height: var(--leading-tight);
		text-align: left;
		cursor: pointer;
		transition: color var(--transition-fast);
	}

	.trigger:hover:not(:disabled) {
		color: var(--text-primary);
	}

	.trigger:focus-visible {
		outline: var(--border-width) solid var(--color-primary);
		outline-offset: var(--border-width);
	}

	.trigger:disabled {
		opacity: 0.5;
		cursor: not-allowed;
	}

	.label {
		display: inline-flex;
		align-items: center;
		flex: 1;
		min-width: 0;
		line-height: var(--leading-none);
	}

	.chevron {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		color: var(--text-secondary);
		transition: transform var(--transition-fast);
	}

	.chevron.rotated {
		transform: rotate(90deg);
	}

	.panel {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
		padding: var(--space-xs);
		box-sizing: border-box;
		min-width: 0;
	}

	@media (prefers-reduced-motion: reduce) {
		.trigger,
		.chevron {
			transition: none;
		}
	}
</style>
