<script lang="ts">
	import { getContext, onDestroy, setContext } from 'svelte';
	import type {
		SortableItemContext,
		SortableItemProps,
		SortableListController
	} from '$lib/types/layout.js';
	import {
		SORTABLE_ITEM_CONTEXT_KEY,
		SORTABLE_LIST_CONTEXT_KEY
	} from '$lib/utils/sortable.svelte.js';

	let {
		index,
		disabled = false,
		children,
		class: className = '',
		style = '',
		...restProps
	}: SortableItemProps = $props();

	const listCtrl = getContext<SortableListController | undefined>(SORTABLE_LIST_CONTEXT_KEY);

	let effectiveDisabled = $derived(disabled || Boolean(listCtrl?.disabled));
	let isDragging = $derived(listCtrl?.draggingIndex === index);
	let isDropTarget = $derived(
		listCtrl?.dropTargetIndex === index &&
			listCtrl?.draggingIndex !== null &&
			listCtrl?.draggingIndex !== index
	);

	const fallbackNoop = () => {};
	let handleProps = $derived(
		listCtrl
			? listCtrl.getHandleProps(index, effectiveDisabled)
			: {
					onpointerdown: fallbackNoop,
					onpointermove: fallbackNoop,
					onpointerup: fallbackNoop,
					onpointercancel: fallbackNoop,
					onlostpointercapture: fallbackNoop,
					onkeydown: fallbackNoop
				}
	);

	const itemCtx: SortableItemContext = {
		get index() {
			return index;
		},
		get isDragging() {
			return isDragging;
		},
		get isDropTarget() {
			return isDropTarget;
		},
		get disabled() {
			return effectiveDisabled;
		},
		get handleProps() {
			return handleProps;
		}
	};

	setContext(SORTABLE_ITEM_CONTEXT_KEY, itemCtx);

	onDestroy(() => {
		if (listCtrl?.draggingIndex === index) {
			listCtrl.cancelDrag();
		}
	});
</script>

<div
	role="listitem"
	data-sortable-item=""
	data-index={index}
	class="sortable-item {className}"
	class:is-dragging={isDragging}
	class:is-drop-target={isDropTarget}
	class:disabled={effectiveDisabled}
	{style}
	{...restProps}
>
	{#if children}
		{@render children(itemCtx)}
	{/if}
</div>

<style>
	.sortable-item {
		position: relative;
		box-sizing: border-box;
		border-radius: var(--radius-xs);
		transition: opacity var(--transition-fast);
	}

	.sortable-item.is-dragging {
		opacity: 0.72;
		z-index: var(--layer-content);
		outline: var(--border-width) solid var(--color-primary);
		box-shadow: var(--shadow-md);
	}

	.sortable-item.is-drop-target {
		outline: var(--border-width) dashed var(--color-primary);
		outline-offset: var(--space-xxs);
	}

	.sortable-item.disabled {
		opacity: 0.5;
	}

	@media (prefers-reduced-motion: reduce) {
		.sortable-item {
			transition: none;
		}
	}
</style>
