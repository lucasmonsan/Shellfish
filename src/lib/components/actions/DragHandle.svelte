<script lang="ts">
	import { getContext } from 'svelte';
	import type { DragHandleProps } from '$lib/types/actions.js';
	import type { SortableItemContext } from '$lib/types/layout.js';
	import { SORTABLE_ITEM_CONTEXT_KEY } from '$lib/utils/sortable.svelte.js';
	import { getI18n } from '$lib/utils/i18n.svelte.js';
	import IconButton from './IconButton.svelte';
	import DotsSixVertical from '../icons/DotsSixVertical.svelte';

	let {
		label,
		ariaLabel,
		title,
		variant = 'ghost',
		size = 'sm',
		compact = true,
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

<IconButton
	{type}
	{variant}
	{size}
	{compact}
	disabled={effectiveDisabled}
	label={resolvedAriaLabel}
	title={title ?? resolvedAriaLabel}
	class="drag-handle {itemCtx?.isDragging ? 'dragging' : ''} {className}"
	onpointerdown={handlePointerDown}
	onpointermove={handlePointerMove}
	onpointerup={handlePointerUp}
	onpointercancel={handlePointerCancel}
	onlostpointercapture={handleLostPointerCapture}
	onkeydown={handleKeyDown}
	{...restProps}
>
	<DotsSixVertical size={iconSize} />
</IconButton>

<style>
	:global(button.drag-handle) {
		touch-action: none;
		user-select: none;
		-webkit-user-select: none;
		-webkit-touch-callout: none;
		cursor: grab;
	}

	:global(button.drag-handle:active:not(:disabled)),
	:global(button.drag-handle.dragging:not(:disabled)) {
		cursor: grabbing;
		color: var(--color-primary);
	}
</style>
