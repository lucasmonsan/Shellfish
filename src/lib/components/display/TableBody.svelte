<script lang="ts">
	import { setContext } from 'svelte';
	import type { TableBodyProps } from '$lib/types/display.js';
	import { TABLE_SECTION_CONTEXT_KEY, type TableSectionKind } from './table-context.js';

	let { children, class: className = '', ...restProps }: TableBodyProps = $props();

	setContext<TableSectionKind>(TABLE_SECTION_CONTEXT_KEY, 'body');
</script>

<tbody class="table-body {className}" {...restProps}>
	{@render children?.()}
</tbody>

<style>
	.table-body {
		background-color: var(--bg-surface);
	}
</style>
