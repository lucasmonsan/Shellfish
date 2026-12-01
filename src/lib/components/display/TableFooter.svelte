<script lang="ts">
	import { setContext } from 'svelte';
	import type { TableFooterProps } from '$lib/types/display.js';
	import { TABLE_SECTION_CONTEXT_KEY, type TableSectionKind } from './table-context.js';

	let { children, class: className = '', ...restProps }: TableFooterProps = $props();

	setContext<TableSectionKind>(TABLE_SECTION_CONTEXT_KEY, 'foot');
</script>

<tfoot class="table-footer {className}" {...restProps}>
	{@render children?.()}
</tfoot>

<style>
	.table-footer {
		background-color: var(--bg-secondary);
		border-top: calc(var(--border-width) * 2) solid var(--border-color);
		font-weight: 600;
	}
</style>
