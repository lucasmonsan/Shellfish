<script lang="ts">
	import { setContext } from 'svelte';
	import type { TableHeaderProps } from '$lib/types/display.js';
	import { TABLE_SECTION_CONTEXT_KEY, type TableSectionKind } from './table-context.js';

	let { children, class: className = '', ...restProps }: TableHeaderProps = $props();

	setContext<TableSectionKind>(TABLE_SECTION_CONTEXT_KEY, 'head');
</script>

<thead class="table-header {className}" {...restProps}>
	{@render children?.()}
</thead>

<style>
	.table-header {
		background-color: var(--bg-secondary);
		border-bottom: var(--border-width) solid var(--border-color);
	}
</style>
