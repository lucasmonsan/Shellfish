<script lang="ts">
	import Modal from '$lib/components/overlay/Modal.svelte';
	import Tags from '$lib/components/forms/Tags.svelte';
</script>

<Modal open title="Modal" scrollable size="sm">
	<Tags
		options={[
			{ value: 'a', label: 'Ação' },
			{ value: 'b', label: 'Drama' },
			{ value: 'c', label: 'Terror' },
			{ value: 'd', label: 'Suspense' }
		]}
	/>
</Modal>
