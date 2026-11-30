<script lang="ts">
	import type { MarqueeProps } from '$lib/types/display.js';

	let {
		text,
		children,
		tag = 'span',
		size = 'inherit',
		weight = 'inherit',
		color = 'inherit',
		leading = 'normal',
		block = false,
		speed = 40,
		title,
		onpointerenter,
		onpointerleave,
		onpointerdown,
		onclick,
		class: className = '',
		style = '',
		...restProps
	}: MarqueeProps = $props();

	let containerEl = $state<HTMLElement>();
	let contentEl = $state<HTMLSpanElement>();
	let hasOverflow = $state(false);
	let isAnimating = $state(false);
	let lastPointerType = $state<string>('mouse');
	let currentAnimation: Animation | null = null;

	function isReducedMotionPreferred(): boolean {
		return (
			typeof window !== 'undefined' &&
			typeof window.matchMedia === 'function' &&
			window.matchMedia('(prefers-reduced-motion: reduce)').matches
		);
	}

	function measureOverflow() {
		if (!containerEl || !contentEl) {
			hasOverflow = false;
			return;
		}
		const overflowPx = Math.ceil(contentEl.scrollWidth - containerEl.clientWidth);
		hasOverflow = overflowPx > 1;
		if (!hasOverflow && isAnimating) {
			stopScroll();
		}
	}

	function stopScroll() {
		if (currentAnimation) {
			currentAnimation.cancel();
			currentAnimation = null;
		}
		isAnimating = false;
	}

	function startScroll(resetOnFinish: boolean) {
		if (!containerEl || !contentEl || isReducedMotionPreferred()) return;

		const distance = Math.ceil(contentEl.scrollWidth - containerEl.clientWidth);
		if (distance <= 1) {
			hasOverflow = false;
			return;
		}

		stopScroll();
		isAnimating = true;

		if (typeof contentEl.animate !== 'function') {
			isAnimating = false;
			return;
		}

		const safeSpeed = Math.max(10, speed);
		const durationMs = Math.max(800, Math.round((distance / safeSpeed) * 1000));

		currentAnimation = contentEl.animate(
			[{ transform: 'translateX(0px)' }, { transform: `translateX(-${distance}px)` }],
			{
				duration: durationMs,
				easing: 'linear',
				fill: resetOnFinish ? 'none' : 'forwards'
			}
		);

		currentAnimation.onfinish = () => {
			if (resetOnFinish) {
				currentAnimation = null;
				isAnimating = false;
			}
		};

		currentAnimation.oncancel = () => {
			isAnimating = false;
		};
	}

	$effect(() => {
		// Re-avalia quando text muda
		void text;
		const root = containerEl;
		const inner = contentEl;
		if (!root || !inner) return;

		measureOverflow();

		if (typeof ResizeObserver !== 'undefined') {
			const observer = new ResizeObserver(() => {
				if (!isAnimating) {
					measureOverflow();
				}
			});
			observer.observe(root);
			observer.observe(inner);
			return () => {
				observer.disconnect();
				stopScroll();
			};
		}

		return () => {
			stopScroll();
		};
	});

	function handlePointerDown(event: PointerEvent) {
		lastPointerType = event.pointerType || 'mouse';
		onpointerdown?.(event as PointerEvent & { currentTarget: EventTarget & HTMLElement });
	}

	function handlePointerEnter(event: PointerEvent) {
		if (event.pointerType !== 'touch' && hasOverflow) {
			startScroll(false);
		}
		onpointerenter?.(event as PointerEvent & { currentTarget: EventTarget & HTMLElement });
	}

	function handlePointerLeave(event: PointerEvent) {
		if (event.pointerType !== 'touch' && isAnimating) {
			stopScroll();
		}
		onpointerleave?.(event as PointerEvent & { currentTarget: EventTarget & HTMLElement });
	}

	function handleClick(event: MouseEvent) {
		if (lastPointerType === 'touch' && hasOverflow) {
			if (isAnimating) {
				stopScroll();
			} else {
				startScroll(true);
			}
		}
		onclick?.(event as MouseEvent & { currentTarget: EventTarget & HTMLElement });
	}

	let resolvedTitle = $derived(title ?? (hasOverflow && text ? text : undefined));
</script>

<svelte:element
	this={tag}
	bind:this={containerEl}
	class="marquee size-{size} weight-{weight} color-{color} leading-{leading} {className}"
	class:block
	class:has-overflow={hasOverflow}
	class:is-animating={isAnimating}
	data-overflow={hasOverflow ? 'true' : undefined}
	title={resolvedTitle}
	onpointerdown={handlePointerDown}
	onpointerenter={handlePointerEnter}
	onpointerleave={handlePointerLeave}
	onclick={handleClick}
	{style}
	{...restProps}
>
	<span bind:this={contentEl} class="marquee-content">
		{#if children}
			{@render children()}
		{:else if text !== undefined}
			{text}
		{/if}
	</span>
</svelte:element>

<style>
	.marquee {
		display: inline-block;
		width: fit-content;
		max-width: 100%;
		min-width: 0;
		flex-shrink: 1;
		overflow: hidden;
		vertical-align: bottom;
		margin: 0;
		box-sizing: border-box;
	}

	.marquee.block {
		display: block;
		width: 100%;
	}

	.marquee.has-overflow {
		cursor: pointer;
	}

	.marquee-content {
		display: block;
		max-width: 100%;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.marquee.is-animating .marquee-content {
		max-width: none;
		width: max-content;
		overflow: visible;
		text-overflow: clip;
		will-change: transform;
	}

	/* Escala Tipográfica */
	.size-inherit {
		font-size: inherit;
	}
	.size-xxs {
		font-size: var(--text-xxs);
	}
	.size-xs {
		font-size: var(--text-xs);
	}
	.size-sm {
		font-size: var(--text-sm);
	}
	.size-md {
		font-size: var(--text-md);
	}
	.size-lg {
		font-size: var(--text-lg);
	}
	.size-xl {
		font-size: var(--text-xl);
	}

	/* Pesos Tipográficos */
	.weight-inherit {
		font-weight: inherit;
	}
	.weight-normal {
		font-weight: 400;
	}
	.weight-medium {
		font-weight: 500;
	}
	.weight-semibold {
		font-weight: 600;
	}
	.weight-bold {
		font-weight: 700;
	}

	/* Cores Semânticas de Texto */
	.color-inherit {
		color: inherit;
	}
	.color-primary {
		color: var(--text-primary);
	}
	.color-secondary {
		color: var(--text-secondary);
	}
	.color-muted {
		color: var(--text-muted);
	}

	/* Altura de Linha */
	.leading-none {
		line-height: var(--leading-none);
	}
	.leading-tight {
		line-height: var(--leading-tight);
	}
	.leading-normal {
		line-height: var(--leading-normal);
	}
	.leading-relaxed {
		line-height: var(--leading-relaxed);
	}

	@media (prefers-reduced-motion: reduce) {
		.marquee.has-overflow {
			cursor: default;
		}
	}
</style>
