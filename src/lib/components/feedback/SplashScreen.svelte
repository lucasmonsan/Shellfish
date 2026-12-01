<script lang="ts">
	import type { SplashScreenProps } from '$lib/types/feedback.js';
	import Column from '$lib/components/layout/Column.svelte';
	import Text from '$lib/components/display/Text.svelte';
	import Spinner from '$lib/components/feedback/Spinner.svelte';
	import { getI18n } from '$lib/utils/i18n.svelte.js';

	let {
		appName,
		logoSrc,
		logoAlt,
		subtitle,
		footerText,
		loading = false,
		minDuration = 1500,
		showSpinner = true,
		children,
		class: className = '',
		style = '',
		...restProps
	}: SplashScreenProps = $props();

	const i18n = getI18n();

	let isHydrated = $state(false);
	let isVisible = $state(true);
	let isFadingOut = $state(false);
	let minElapsed = $state(false);

	const resolvedLogoAlt = $derived(logoAlt ?? appName);
	const canDismiss = $derived(minElapsed && !loading);

	$effect(() => {
		isHydrated = true;
		minElapsed = false;

		const waitMs = Math.max(0, minDuration);
		if (waitMs === 0) {
			minElapsed = true;
			return;
		}

		const timer = setTimeout(() => {
			minElapsed = true;
		}, waitMs);

		return () => {
			clearTimeout(timer);
		};
	});

	$effect(() => {
		if (!canDismiss) {
			isFadingOut = false;
			return;
		}

		const reducedMotion =
			typeof window !== 'undefined' &&
			window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		if (reducedMotion) {
			isVisible = false;
			return;
		}

		isFadingOut = true;
		const fadeTimer = setTimeout(() => {
			isVisible = false;
		}, 250);

		return () => {
			clearTimeout(fadeTimer);
		};
	});
</script>

{#if isVisible}
	<div
		role="status"
		aria-live="polite"
		aria-busy="true"
		aria-label={appName}
		class="splash-screen {className}"
		class:hydrated={isHydrated}
		class:is-fading-out={isFadingOut}
		{style}
		{...restProps}
	>
		<div class="splash-body">
			{#if children}
				{@render children()}
			{:else}
				<Column align="center" gap="sm">
					{#if logoSrc}
						<img
							class="splash-logo"
							src={logoSrc}
							alt={resolvedLogoAlt}
							loading="eager"
							decoding="async"
						/>
					{/if}
					<Text
						as="p"
						size="2xl"
						weight="bold"
						leading="tight"
						color="primary"
						class="splash-title"
						text={appName}
					/>
					{#if subtitle}
						<Text
							as="p"
							size="sm"
							leading="normal"
							color="secondary"
							class="splash-subtitle"
							text={subtitle}
						/>
					{/if}
					{#if showSpinner}
						<div class="splash-spinner">
							<Spinner label={i18n.t('common.loading')} />
						</div>
					{/if}
				</Column>
			{/if}
		</div>

		{#if footerText}
			<div class="splash-footer-slot">
				<Text
					as="p"
					size="xs"
					font="mono"
					leading="normal"
					color="muted"
					align="center"
					class="splash-footer"
					text={footerText}
				/>
			</div>
		{/if}
	</div>
{/if}

<style>
	@keyframes splash-content-in {
		from {
			opacity: 0;
			transform: translateY(var(--space-xs));
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	@keyframes splash-failsafe {
		from {
			opacity: 1;
			pointer-events: auto;
		}
		to {
			opacity: 0;
			visibility: hidden;
			pointer-events: none;
		}
	}

	.splash-screen {
		position: fixed;
		inset: 0;
		z-index: var(--layer-toast);
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: var(--space-lg);
		box-sizing: border-box;
		background-color: var(--bg-primary);
		color: var(--text-primary);
		opacity: 1;
		transition: opacity var(--transition-base);
	}

	.splash-screen:not(.hydrated) {
		animation: splash-failsafe var(--duration-base) var(--ease-standard) 4s forwards;
	}

	.splash-screen.is-fading-out {
		opacity: 0;
		pointer-events: none;
	}

	.splash-body {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		width: 100%;
		max-width: var(--container-sm);
		animation: splash-content-in var(--duration-base) var(--ease-decelerate) both;
	}

	.splash-logo {
		width: calc(var(--base) * 4.5);
		height: calc(var(--base) * 4.5);
		max-width: 100%;
		object-fit: contain;
		display: block;
		flex-shrink: 0;
		border-radius: var(--radius-xs);
	}

	.splash-spinner {
		margin-top: var(--space-sm);
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.splash-footer-slot {
		position: absolute;
		left: var(--space-lg);
		right: var(--space-lg);
		bottom: var(--space-lg);
	}

	@media (prefers-reduced-motion: reduce) {
		.splash-screen {
			transition: none;
		}

		.splash-screen:not(.hydrated) {
			animation: splash-failsafe 1ms linear 4s forwards;
		}

		.splash-body {
			animation: none;
		}
	}
</style>
