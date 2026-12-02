<script lang="ts">
	import type { AppShellProps } from '$lib/types/layout.js';

	let {
		top,
		children,
		floatingBottom,
		bottom,
		scrollFades = true,
		scrollFadeTop,
		scrollFadeBottom,
		class: className = '',
		...restProps
	}: AppShellProps = $props();

	let showFadeTop = $derived(scrollFadeTop !== undefined ? scrollFadeTop : scrollFades);
	let showFadeBottom = $derived(scrollFadeBottom !== undefined ? scrollFadeBottom : scrollFades);

	let contentElement = $state<HTMLElement>();
	let contentInnerElement = $state<HTMLElement>();
	let hasScrollTop = $state(false);
	let hasScrollBottom = $state(false);

	function updateScrollState() {
		if (!contentElement) return;
		const { scrollTop, scrollHeight, clientHeight } = contentElement;
		// Tolerância de 4px para arredondamentos de subpixel
		hasScrollTop = scrollTop > 4;
		hasScrollBottom = scrollHeight - scrollTop - clientHeight > 4;
	}

	$effect(() => {
		if (!contentElement || !contentInnerElement) return;

		updateScrollState();

		const observer = new ResizeObserver(() => {
			updateScrollState();
		});

		observer.observe(contentElement);
		observer.observe(contentInnerElement);

		return () => {
			observer.disconnect();
		};
	});
</script>

<div class="app-shell {className}" {...restProps}>
	{#if top}
		<header>
			{@render top()}
		</header>
	{/if}

	<div class="shell-content-wrapper">
		{#if showFadeTop}
			<div
				class="scroll-fade scroll-fade--top"
				class:is-active={hasScrollTop}
				aria-hidden="true"
			></div>
		{/if}

		<main
			bind:this={contentElement}
			class="app-shell-scroll"
			class:has-overflow-top={hasScrollTop}
			class:has-overflow-bottom={hasScrollBottom}
			onscroll={updateScrollState}
		>
			<div class="app-shell-content" bind:this={contentInnerElement}>
				{@render children()}
			</div>
		</main>

		{#if showFadeBottom}
			<div
				class="scroll-fade scroll-fade--bottom"
				class:is-active={hasScrollBottom}
				aria-hidden="true"
			></div>
		{/if}

		{#if floatingBottom}
			<div class="shell-floating-bottom">
				{@render floatingBottom()}
			</div>
		{/if}
	</div>

	{#if bottom}
		<footer>
			{@render bottom()}
		</footer>
	{/if}
</div>

<style>
	.app-shell {
		display: flex;
		flex-direction: column;
		height: 100dvh;
		max-height: 100dvh;
		width: 100%;
		overflow: hidden;
		background-color: var(--bg-primary);
		color: var(--text-primary);
		position: relative;
	}

	header {
		flex-shrink: 0;
		z-index: var(--layer-header);
		background-color: var(--backdrop-shell-bar);
		backdrop-filter: var(--blur-surface);
		border-bottom: var(--border-width) solid var(--border-strong);
		box-shadow: var(--shadow-sm);
		transition:
			background-color var(--transition-base),
			border-color var(--transition-base);
	}

	.shell-content-wrapper {
		flex: 1;
		min-height: 0;
		position: relative;
		display: flex;
		flex-direction: column;
		overflow: hidden;
	}

	main {
		flex: 1;
		min-height: 0;
		overflow-y: auto;
		overflow-x: hidden;
		-webkit-overflow-scrolling: touch;
		scroll-behavior: smooth;
	}

	.app-shell-content {
		display: flex;
		flex-direction: column;
		min-height: 100%;
		width: 100%;
		box-sizing: border-box;
	}

	footer {
		flex-shrink: 0;
		z-index: var(--layer-sticky);
		background-color: var(--backdrop-shell-bar);
		backdrop-filter: var(--blur-surface);
		border-top: var(--border-width) solid var(--border-strong);
		box-shadow: var(--shadow-sm);
		transition:
			background-color var(--transition-base),
			border-color var(--transition-base);
	}

	.scroll-fade {
		position: absolute;
		left: 0;
		right: 0;
		height: var(--scroll-fade-height);
		pointer-events: none;
		z-index: var(--layer-sticky);
		opacity: 0;
		transition: opacity var(--transition-fast);
	}

	.scroll-fade--top {
		top: 0;
		background: linear-gradient(to bottom, var(--bg-primary), transparent);
	}

	.scroll-fade--bottom {
		bottom: 0;
		background: linear-gradient(to top, var(--bg-primary), transparent);
	}

	.scroll-fade.is-active {
		opacity: 1;
	}

	.shell-floating-bottom {
		position: absolute;
		left: 0;
		right: 0;
		bottom: 0;
		z-index: var(--layer-sticky);
		padding: var(--space-sm) var(--space-md);
		pointer-events: none;
		display: flex;
		justify-content: center;
		box-sizing: border-box;
	}

	@media (prefers-reduced-motion: reduce) {
		.app-shell,
		.app-shell-header,
		.app-shell-sidebar,
		.scroll-fade {
			transition: none;
		}
	}
</style>
