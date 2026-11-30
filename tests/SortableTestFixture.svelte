<script lang="ts">
	import { SortableList, SortableItem, DragHandle } from '$lib/index.js';

	let {
		items = ['A', 'B', 'C'],
		disabled = false,
		onReorder = () => {}
	}: {
		items?: string[];
		disabled?: boolean;
		onReorder?: (from: number, to: number) => void;
	} = $props();
</script>

<SortableList {onReorder} {disabled} gap="xs">
	{#each items as item, index (item)}
		<SortableItem {index}>
			<div class="row">
				<DragHandle ariaLabel="Reordenar {item}" />
				<span>{item}</span>
			</div>
		</SortableItem>
	{/each}
</SortableList>
