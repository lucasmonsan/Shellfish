<script lang="ts">
	import type { TooltipPlacement, TooltipProps } from '$lib/types/overlay.js';

	let {
		text = '',
		placement = 'top',
		delay = 150,
		disabled = false,
		trigger,
		children,
		class: className = '',
		style = '',
		...restProps
	}: TooltipProps = $props();

	const tooltipId = $props.id();
	let rootEl = $state<HTMLDivElement>();
	let bubbleEl = $state<HTMLDivElement>();
	let mounted = $state(false);
	let visible = $state(false);
	let pinned = $state(false);
	let resolvedPlacement = $derived<TooltipPlacement>(placement);
	let bubbleStyle = $state('');
	let timeoutId = $state<ReturnType<typeof setTimeout> | null>(null);
	let rafId: number | null = null;
	let unmountTimeoutId: ReturnType<typeof setTimeout> | null = null;

	function updatePosition() {
		if (!rootEl || typeof window === 'undefined') return;

		const rect = rootEl.getBoundingClientRect();
		const bubbleRect = bubbleEl?.getBoundingClientRect();
		const bubbleWidth = bubbleRect?.width || bubbleEl?.offsetWidth || 160;
		const bubbleHeight = bubbleRect?.height || bubbleEl?.offsetHeight || 36;
		const vw = window.innerWidth;
		const vh = window.innerHeight;
		const gap = 6;
		const pad = 8;

		let activePlacement: TooltipPlacement = placement;

		if (
			activePlacement === 'top' &&
			rect.top - gap - bubbleHeight < pad &&
			vh - rect.bottom > rect.top
		) {
			activePlacement = 'bottom';
		} else if (
			activePlacement === 'bottom' &&
			rect.bottom + gap + bubbleHeight > vh - pad &&
			rect.top > vh - rect.bottom
		) {
			activePlacement = 'top';
		} else if (
			activePlacement === 'left' &&
			rect.left - gap - bubbleWidth < pad &&
			vw - rect.right > rect.left
		) {
			activePlacement = 'right';
		} else if (
			activePlacement === 'right' &&
			rect.right + gap + bubbleWidth > vw - pad &&
			rect.left > vw - rect.right
		) {
			activePlacement = 'left';
		}

		let left: number;
		let top: number;

		if (activePlacement === 'top' || activePlacement === 'bottom') {
			const rawLeft = rect.left + rect.width / 2 - bubbleWidth / 2;
			left = Math.max(pad, Math.min(rawLeft, vw - bubbleWidth - pad));
			top =
				activePlacement === 'top'
					? Math.max(pad, rect.top - gap - bubbleHeight)
					: Math.min(vh - bubbleHeight - pad, rect.bottom + gap);
		} else {
			const rawTop = rect.top + rect.height / 2 - bubbleHeight / 2;
			top = Math.max(pad, Math.min(rawTop, vh - bubbleHeight - pad));
			left =
				activePlacement === 'left'
					? Math.max(pad, rect.left - gap - bubbleWidth)
					: Math.min(vw - bubbleWidth - pad, rect.right + gap);
		}

		resolvedPlacement = activePlacement;
		bubbleStyle = `left: ${Math.round(left)}px; top: ${Math.round(top)}px;`;
	}

	function show() {
		if (disabled || !text) return;
		clear();
		if (unmountTimeoutId) {
			clearTimeout(unmountTimeoutId);
			unmountTimeoutId = null;
		}
		mounted = true;
		if (delay > 0) {
			timeoutId = setTimeout(() => {
				updatePosition();
				visible = true;
			}, delay);
		} else {
			rafId = requestAnimationFrame(() => {
				updatePosition();
				visible = true;
				rafId = null;
			});
		}
	}

	function hide() {
		clear();
		pinned = false;
		visible = false;
		unmountTimeoutId = setTimeout(() => {
			mounted = false;
			unmountTimeoutId = null;
		}, 200);
	}

	function toggle(event?: MouseEvent) {
		if (disabled || !text) return;
		event?.stopPropagation();

		if (pinned) {
			hide();
			return;
		}

		clear();
		if (unmountTimeoutId) {
			clearTimeout(unmountTimeoutId);
			unmountTimeoutId = null;
		}
		pinned = true;
		mounted = true;
		visible = true;
		rafId = requestAnimationFrame(() => {
			updatePosition();
			rafId = null;
		});
	}

	function clear() {
		if (timeoutId !== null) {
			clearTimeout(timeoutId);
			timeoutId = null;
		}
		if (rafId !== null) {
			cancelAnimationFrame(rafId);
			rafId = null;
		}
	}

	function handlePointerEnter(e: PointerEvent) {
		if (e.pointerType === 'touch' || pinned) return;
		show();
	}

	function handlePointerLeave(e: PointerEvent) {
		if (e.pointerType === 'touch' || pinned) return;
		hide();
	}

	function handleFocusIn() {
		if (pinned) return;
		show();
	}

	function handleFocusOut(e: FocusEvent) {
		if (rootEl && e.relatedTarget instanceof Node && rootEl.contains(e.relatedTarget)) {
			return;
		}
		hide();
	}

	function handleKeyDown(e: KeyboardEvent) {
		if (e.key === 'Escape' && (visible || pinned)) {
			e.preventDefault();
			e.stopPropagation();
			hide();
		}
	}

	$effect(() => {
		if (!mounted) return;
		updatePosition();

		function onViewportChange() {
			updatePosition();
		}

		window.addEventListener('resize', onViewportChange, { passive: true });
		window.addEventListener('scroll', onViewportChange, { passive: true, capture: true });
		return () => {
			window.removeEventListener('resize', onViewportChange);
			window.removeEventListener('scroll', onViewportChange, true);
		};
	});

	$effect(() => {
		if (!visible && !pinned) return;

		function onGlobalKeyDown(e: KeyboardEvent) {
			if (e.key === 'Escape') {
				e.preventDefault();
				e.stopPropagation();
				hide();
			}
		}

		function onGlobalPointerDown(e: PointerEvent) {
			const target = e.target as Node | null;
			if (!target) return;
			if (rootEl?.contains(target) || bubbleEl?.contains(target)) return;
			hide();
		}

		window.addEventListener('keydown', onGlobalKeyDown, true);
		document.addEventListener('pointerdown', onGlobalPointerDown, true);
		return () => {
			window.removeEventListener('keydown', onGlobalKeyDown, true);
			document.removeEventListener('pointerdown', onGlobalPointerDown, true);
		};
	});

	$effect(() => {
		return () => {
			clear();
			if (unmountTimeoutId) {
				clearTimeout(unmountTimeoutId);
			}
		};
	});
</script>

<div
	bind:this={rootEl}
	class="tooltip-root {className}"
	onpointerenter={handlePointerEnter}
	onpointerleave={handlePointerLeave}
	onfocusin={handleFocusIn}
	onfocusout={handleFocusOut}
	onkeydown={handleKeyDown}
	{style}
	{...restProps}
>
	{#if trigger}
		{@render trigger(visible ? tooltipId : undefined, toggle, visible)}
	{:else if children}
		{@render children(visible ? tooltipId : undefined, toggle, visible)}
	{/if}

	{#if mounted && text}
		<div
			bind:this={bubbleEl}
			id={tooltipId}
			role="tooltip"
			data-floating-positioned="true"
			style={bubbleStyle}
			class="tooltip-bubble placement-{resolvedPlacement}"
			class:visible
		>
			{text}
		</div>
	{/if}
</div>

<style>
	.tooltip-root {
		position: relative;
		display: inline-flex;
		box-sizing: border-box;
		vertical-align: middle;
	}

	.tooltip-bubble {
		position: fixed;
		z-index: var(--layer-toast);
		width: max-content;
		max-width: min(calc(var(--base) * 16), calc(100vw - var(--space-xl)));
		white-space: normal;
		text-align: center;
		text-wrap: balance;
		padding: var(--space-xs) var(--space-sm);
		border: var(--border-width) solid var(--border-color);
		border-radius: var(--radius-xs);
		background-color: var(--text-primary);
		color: var(--bg-primary);
		font-family: var(--font-sans);
		font-size: var(--text-xs);
		font-weight: 500;
		line-height: 1.3;
		box-shadow: var(--shadow-md);
		box-sizing: border-box;
		opacity: 0;
		pointer-events: none;
		transition:
			opacity var(--duration-fast) var(--ease-standard),
			transform var(--duration-fast) var(--ease-standard);
	}

	.tooltip-bubble.visible {
		opacity: 1;
		pointer-events: auto;
	}

	/* Zona de ponte invisível para hover contínuo (WCAG 2.1 SC 1.4.13) */
	.tooltip-bubble::before {
		content: '';
		position: absolute;
		inset: calc(var(--space-sm) * -1);
	}

	/* Posicionamentos com elevação suave */
	.placement-top {
		transform: translateY(var(--space-xs)) scale(0.96);
	}

	.placement-top.visible {
		transform: translateY(0) scale(1);
	}

	.placement-bottom {
		transform: translateY(calc(var(--space-xs) * -1)) scale(0.96);
	}

	.placement-bottom.visible {
		transform: translateY(0) scale(1);
	}

	.placement-left {
		transform: translateX(var(--space-xs)) scale(0.96);
	}

	.placement-left.visible {
		transform: translateX(0) scale(1);
	}

	.placement-right {
		transform: translateX(calc(var(--space-xs) * -1)) scale(0.96);
	}

	.placement-right.visible {
		transform: translateX(0) scale(1);
	}

	@media (prefers-reduced-motion: reduce) {
		.tooltip-bubble {
			transition: none;
		}

		.placement-top,
		.placement-top.visible,
		.placement-bottom,
		.placement-bottom.visible,
		.placement-left,
		.placement-left.visible,
		.placement-right,
		.placement-right.visible {
			transform: none;
		}
	}
</style>
