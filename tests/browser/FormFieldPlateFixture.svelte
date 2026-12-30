<script lang="ts">
	import FormField from '$lib/components/forms/FormField.svelte';
	import Input from '$lib/components/forms/Input.svelte';
	import Tags from '$lib/components/forms/Tags.svelte';
	import Textarea from '$lib/components/forms/Textarea.svelte';
	import Slider from '$lib/components/forms/Slider.svelte';
	import type { Size } from '$lib/types/tokens.js';

	let { size = 'md' }: { size?: Size } = $props();
	const long = 'Rótulo muito longo que precisa ser truncado sem vazar do campo '.repeat(3);
</script>

<p data-testid="above">Acima</p>
<FormField label={long} forId="plate-input" required>
	<Input id="plate-input" {size} value="Texto" />
</FormField>
<FormField label="Notas" forId="plate-textarea">
	<Textarea id="plate-textarea" {size} value="Texto" />
</FormField>
<FormField label="Tags" forId="plate-tags">
	<Tags id="plate-tags" {size} tags={['Um']} />
</FormField>
<FormField label="Volume" forId="plate-slider">
	<Slider id="plate-slider" {size} />
</FormField>
