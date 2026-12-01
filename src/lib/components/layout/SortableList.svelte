<script lang="ts">
	import { onDestroy, setContext } from 'svelte';
	import type { SortableListProps } from '$lib/types/layout.js';
	import { createSortableList, SORTABLE_LIST_CONTEXT_KEY } from '$lib/utils/sortable.svelte.js';

	let {
		onReorder,
		gap = 'xs',
		disabled = false,
		children,
		class: className = '',
		style = '',
		...restProps
	}: SortableListProps = $props();

	let listEl = $state<HTMLDivElement>();

	const controller = createSortableList({
		onReorder: (from, to) => onReorder(from, to),
		getListElement: () => listEl,
		isDisabled: () => disabled
	});

	setContext(SORTABLE_LIST_CONTEXT_KEY, controller);

	onDestroy(() => {
		controller.cancelDrag();
	});
</script>

<div
	bind:this={listEl}
	role="list"
	class="sortable-list {className}"
	class:is-sorting={controller.draggingIndex !== null}
	class:disabled
	style="--sortable-gap: var(--space-{gap}); {style}"
	{...restProps}
>
	{#if children}
		{@render children()}
	{/if}
</div>

<style>
	.sortable-list {
		display: flex;
		flex-direction: column;
		gap: var(--sortable-gap, var(--space-xs));
		width: 100%;
		box-sizing: border-box;
	}

	.sortable-list.is-sorting {
		user-select: none;
		touch-action: none;
	}
</style>
