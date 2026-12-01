<script lang="ts">
	import SplashScreen from '$lib/components/feedback/SplashScreen.svelte';

	let loading = $state(true);
</script>

<SplashScreen appName="Shellfish" minDuration={100} {loading} data-testid="splash-overlay">
	<button type="button" data-testid="finish-loading" onclick={() => (loading = false)}>
		Finish
	</button>
</SplashScreen>
