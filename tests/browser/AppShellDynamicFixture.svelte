<script lang="ts">
	import AppShell from '$lib/components/layout/AppShell.svelte';

	let expanded = $state(false);
</script>

<div style="height: 240px; width: 320px;">
	<AppShell style="height: 240px;">
		{#snippet top()}
			<div style="height: 36px; display: flex; align-items: center;">
				<button type="button" data-testid="toggle-overflow" onclick={() => (expanded = !expanded)}>
					{expanded ? 'Shrink' : 'Expand'}
				</button>
			</div>
		{/snippet}

		<div
			data-testid="dynamic-body"
			style="height: {expanded ? '640px' : '40px'}; transition: none;"
		>
			Dynamic Content
		</div>
	</AppShell>
</div>
