<script lang="ts">
	import { getContext } from 'svelte';
	import type { DragHandleProps } from '$lib/types/actions.js';
	import type { SortableItemContext } from '$lib/types/layout.js';
	import { SORTABLE_ITEM_CONTEXT_KEY } from '$lib/utils/sortable.svelte.js';
	import { getI18n } from '$lib/utils/i18n.svelte.js';
	import DotsSixVertical from '../icons/DotsSixVertical.svelte';

	let {
		label,
		ariaLabel,
		title,
		size = 'sm',
		disabled = false,
		type = 'button',
		onpointerdown,
		onpointermove,
		onpointerup,
		onpointercancel,
		onlostpointercapture,
		onkeydown,
		class: className = '',
		...restProps
	}: DragHandleProps = $props();

	const i18n = getI18n();
	const itemCtx = getContext<SortableItemContext | undefined>(SORTABLE_ITEM_CONTEXT_KEY);

	let effectiveDisabled = $derived(disabled || Boolean(itemCtx?.disabled));
	let resolvedAriaLabel = $derived(
		ariaLabel ??
			(restProps['aria-label'] as string | undefined) ??
			label ??
			i18n.t('dnd.drag_handle')
	);
	let iconSize = $derived(size === 'lg' ? 18 : 16);

	function handlePointerDown(event: PointerEvent) {
		itemCtx?.handleProps.onpointerdown(event);
		onpointerdown?.(event as PointerEvent & { currentTarget: EventTarget & HTMLButtonElement });
	}

	function handlePointerMove(event: PointerEvent) {
		itemCtx?.handleProps.onpointermove(event);
		onpointermove?.(event as PointerEvent & { currentTarget: EventTarget & HTMLButtonElement });
	}

	function handlePointerUp(event: PointerEvent) {
		itemCtx?.handleProps.onpointerup(event);
		onpointerup?.(event as PointerEvent & { currentTarget: EventTarget & HTMLButtonElement });
	}

	function handlePointerCancel(event: PointerEvent) {
		itemCtx?.handleProps.onpointercancel(event);
		onpointercancel?.(event as PointerEvent & { currentTarget: EventTarget & HTMLButtonElement });
	}

	function handleLostPointerCapture(event: PointerEvent) {
		itemCtx?.handleProps.onlostpointercapture(event);
		onlostpointercapture?.(
			event as PointerEvent & { currentTarget: EventTarget & HTMLButtonElement }
		);
	}

	function handleKeyDown(event: KeyboardEvent) {
		itemCtx?.handleProps.onkeydown(event);
		onkeydown?.(event as KeyboardEvent & { currentTarget: EventTarget & HTMLButtonElement });
	}
</script>

<button
	{type}
	disabled={effectiveDisabled}
	aria-label={resolvedAriaLabel}
	title={title ?? resolvedAriaLabel}
	class="drag-handle {size} {className}"
	class:dragging={Boolean(itemCtx?.isDragging)}
	onpointerdown={handlePointerDown}
	onpointermove={handlePointerMove}
	onpointerup={handlePointerUp}
	onpointercancel={handlePointerCancel}
	onlostpointercapture={handleLostPointerCapture}
	onkeydown={handleKeyDown}
	{...restProps}
>
	<DotsSixVertical size={iconSize} />
</button>

<style>
	button.drag-handle {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		box-sizing: border-box;
		width: calc(var(--base) * 0.75);
		min-width: calc(var(--base) * 0.75);
		padding: 0;
		margin: 0;
		border: var(--border-width) solid transparent;
		border-radius: var(--radius-xs);
		background-color: transparent;
		color: var(--text-muted);
		flex-shrink: 0;
		white-space: nowrap;
		touch-action: none;
		user-select: none;
		cursor: grab;
		transition:
			background-color var(--transition-fast),
			color var(--transition-fast),
			border-color var(--transition-fast),
			opacity var(--transition-fast);
	}

	button.drag-handle.sm {
		height: var(--control-height-sm);
		min-height: var(--control-height-sm);
	}

	button.drag-handle.md {
		height: var(--control-height);
		min-height: var(--control-height);
	}

	button.drag-handle.lg {
		height: var(--control-height-lg);
		min-height: var(--control-height-lg);
	}

	button.drag-handle:hover:not(:disabled) {
		background-color: var(--bg-secondary);
		color: var(--text-primary);
	}

	button.drag-handle:active:not(:disabled),
	button.drag-handle.dragging:not(:disabled) {
		cursor: grabbing;
		color: var(--color-primary);
		background-color: var(--color-primary-subtle);
	}

	button.drag-handle:focus-visible {
		outline: var(--border-width) solid var(--color-primary);
		outline-offset: var(--space-xxs);
	}

	button.drag-handle:disabled {
		opacity: 0.5;
		cursor: not-allowed;
	}

	@media (prefers-reduced-motion: reduce) {
		button.drag-handle {
			transition: none;
		}
	}
</style>
