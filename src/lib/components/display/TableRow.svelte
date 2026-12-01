<script lang="ts">
	import { getContext } from 'svelte';
	import type { TableRowProps } from '$lib/types/display.js';
	import {
		TABLE_CONTEXT_KEY,
		TABLE_SECTION_CONTEXT_KEY,
		type TableContext,
		type TableSectionKind
	} from './table-context.js';

	let { children, selected = false, class: className = '', ...restProps }: TableRowProps = $props();

	const tableCtx = getContext<TableContext | undefined>(TABLE_CONTEXT_KEY);
	const section = getContext<TableSectionKind | undefined>(TABLE_SECTION_CONTEXT_KEY);

	let isBody = $derived(section === 'body');
	let isStriped = $derived(isBody && Boolean(tableCtx?.getStriped()));
	let isHoverable = $derived(isBody && Boolean(tableCtx?.getHoverable()));
</script>

<tr
	class="table-row {className}"
	class:selected
	class:striped={isStriped}
	class:hoverable={isHoverable}
	{...restProps}
>
	{@render children?.()}
</tr>

<style>
	.table-row {
		border-bottom: var(--border-width) solid var(--border-color);
		transition: background-color var(--transition-fast);
	}

	.table-row:last-child {
		border-bottom: none;
	}

	.table-row.striped:nth-child(even):not(.selected) {
		background-color: var(--bg-secondary);
	}

	.table-row.selected {
		background-color: var(--palette-terracotta-subtle);
	}

	.table-row.hoverable:hover {
		background-color: var(--bg-hover);
	}

	.table-row.hoverable.selected:hover {
		background-color: var(--color-primary-selected);
	}

	@media (prefers-reduced-motion: reduce) {
		.table-row {
			transition: none;
		}
	}
</style>
