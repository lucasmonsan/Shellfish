<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { VideoProps } from '$lib/types/display.js';
	import { getI18n } from '$lib/utils/i18n.svelte.js';
	import Spinner from '../feedback/Spinner.svelte';

	let {
		src,
		webmSrc,
		poster,
		fit = 'cover',
		aspectRatio = '16/9',
		radius = 'xs',
		bordered = false,
		autoplay = false,
		loop = false,
		muted = true,
		playsinline = true,
		controls = false,
		preload = 'metadata',
		fallback,
		ariaLabel,
		class: className = '',
		style = '',
		onloadeddata,
		onerror,
		...restProps
	}: VideoProps = $props();

	const i18n = getI18n();

	let isLoaded = $state(false);
	let hasError = $state(false);
	let prevSources = $state<string | undefined>(undefined);
	let prefersReducedMotion = $state(false);
	let videoEl = $state<HTMLVideoElement>();

	$effect(() => {
		const sourceKey = `${webmSrc ?? ''}|${src ?? ''}`;
		if (sourceKey !== prevSources) {
			prevSources = sourceKey;
			isLoaded = false;
			hasError = false;
		}
	});

	$effect(() => {
		if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
		prefersReducedMotion = mq.matches;

		function handleChange(event: MediaQueryListEvent) {
			prefersReducedMotion = event.matches;
		}

		mq.addEventListener('change', handleChange);
		return () => mq.removeEventListener('change', handleChange);
	});

	$effect(() => {
		if (prefersReducedMotion && videoEl && !videoEl.paused) {
			videoEl.pause();
		}
	});

	function handleLoadedData(event: Event) {
		isLoaded = true;
		hasError = false;
		onloadeddata?.(event);
	}

	function handleError(event: Event) {
		hasError = true;
		isLoaded = false;
		onerror?.(event);
	}

	let hasSource = $derived(Boolean(webmSrc || src));
	let effectiveAutoplay = $derived(autoplay && !prefersReducedMotion);
	let isFallbackVisible = $derived(!hasSource || hasError);
	let isLoading = $derived(
		hasSource && !isLoaded && !hasError && !poster && (preload !== 'none' || effectiveAutoplay)
	);
	let fallbackText = $derived(typeof fallback === 'string' ? fallback : undefined);
	let resolvedAriaLabel = $derived(
		ariaLabel ??
			(restProps['aria-label'] as string | undefined) ??
			fallbackText ??
			i18n.t('video.label')
	);
	let defaultFallbackCopy = $derived(
		hasError ? i18n.t('video.load_error') : i18n.t('video.no_video')
	);
	let dynamicStyles = $derived(aspectRatio !== 'auto' ? `aspect-ratio: ${aspectRatio};` : '');
</script>

<div
	class="sf-video radius-{radius} {className}"
	class:bordered
	class:loaded={isLoaded || Boolean(poster)}
	class:fallback={isFallbackVisible}
	style="{dynamicStyles} {style}"
	role={isFallbackVisible ? 'img' : undefined}
	aria-label={isFallbackVisible ? resolvedAriaLabel : undefined}
	{...restProps}
>
	{#if hasSource && !hasError}
		<video
			bind:this={videoEl}
			{poster}
			autoplay={effectiveAutoplay || undefined}
			{loop}
			{muted}
			{playsinline}
			{controls}
			{preload}
			aria-label={resolvedAriaLabel}
			style:object-fit={fit}
			onloadeddata={handleLoadedData}
			onerror={handleError}
		>
			{#if webmSrc}
				<source src={webmSrc} type="video/webm" onerror={!src ? handleError : undefined} />
			{/if}
			{#if src}
				<source {src} onerror={handleError} />
			{/if}
			<track kind="captions" />
		</video>
	{/if}

	{#if isLoading}
		<div class="loading-content" aria-hidden="true">
			<Spinner size="sm" />
		</div>
	{/if}

	{#if isFallbackVisible}
		<div class="fallback-content" aria-hidden="true">
			{#if typeof fallback === 'function'}
				{@render (fallback as Snippet)()}
			{:else if fallbackText}
				<span class="fallback-text">{fallbackText}</span>
			{:else}
				<span class="fallback-text">{defaultFallbackCopy}</span>
			{/if}
		</div>
	{/if}
</div>

<style>
	.sf-video {
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 100%;
		overflow: hidden;
		box-sizing: border-box;
		vertical-align: middle;
		background-color: var(--bg-secondary);
		color: var(--text-primary);
		flex-shrink: 0;
		max-width: 100%;
	}

	.sf-video.bordered {
		border: var(--border-width) solid var(--border-color);
	}

	.radius-none {
		border-radius: var(--radius-none);
	}

	.radius-xs {
		border-radius: var(--radius-xs);
	}

	.radius-sm {
		border-radius: var(--radius-sm);
	}

	video {
		width: 100%;
		height: 100%;
		display: block;
		border-radius: inherit;
		opacity: 0;
		transition: opacity var(--transition-fast);
	}

	.loaded video {
		opacity: 1;
	}

	.loading-content {
		position: absolute;
		inset: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		pointer-events: none;
	}

	.fallback-content {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 100%;
		height: 100%;
		padding: var(--space-sm);
		box-sizing: border-box;
		color: var(--text-secondary);
		font-family: var(--font-sans);
		font-size: var(--text-xs);
		line-height: var(--leading-tight);
		text-align: center;
		user-select: none;
		overflow: hidden;
	}

	.fallback-text {
		display: inline-block;
		max-width: 100%;
		overflow: hidden;
		text-overflow: ellipsis;
		font-weight: 700;
		letter-spacing: 0.02em;
	}

	@media (prefers-reduced-motion: reduce) {
		video {
			transition: none;
		}
	}
</style>
