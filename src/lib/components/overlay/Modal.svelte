<script lang="ts">
	import { untrack, onDestroy } from 'svelte';
	import type { ModalProps } from '$lib/types/overlay.js';
	import { overlayStack } from '$lib/utils/overlay.svelte.js';
	import { getI18n } from '$lib/utils/i18n.svelte.js';
	import IconButton from '$lib/components/actions/IconButton.svelte';
	import Heading from '$lib/components/display/Heading.svelte';
	import X from '$lib/components/icons/X.svelte';

	let {
		open = $bindable(false),
		size = 'md',
		scrollable = false,
		fixedHeight = false,
		title,
		ariaLabel,
		closeOnEscape = true,
		closeOnClickOutside = true,
		closeOnBack = false,
		showCloseButton = true,
		closeLabel,
		beforeClose,
		header,
		children,
		footer,
		onclose,
		class: className = '',
		style = '',
		...restProps
	}: ModalProps = $props();

	const i18n = getI18n();
	const modalId = $props.id();
	const titleId = `${modalId}-title`;

	let dialogEl = $state<HTMLDialogElement>();
	let previousActiveElement = $state<HTMLElement | null>(null);
	let isClosing = $state(false);
	let closeTimeoutId: ReturnType<typeof setTimeout> | null = null;
	let vvTopPx = $state<string | undefined>(undefined);
	let vvBottomPx = $state<string | undefined>(undefined);
	let vvHeightPx = $state<string | undefined>(undefined);
	let isKeyboardOpen = $state(false);
	let focusScrollRafId: number | null = null;
	let focusScrollTimeoutId: ReturnType<typeof setTimeout> | null = null;

	function clearPendingFocusScroll() {
		if (focusScrollRafId !== null && typeof cancelAnimationFrame === 'function') {
			cancelAnimationFrame(focusScrollRafId);
			focusScrollRafId = null;
		}
		if (focusScrollTimeoutId !== null) {
			clearTimeout(focusScrollTimeoutId);
			focusScrollTimeoutId = null;
		}
	}

	function scrollTargetIntoView(target: HTMLElement | null) {
		if (!open || !dialogEl || !target || !dialogEl.contains(target)) return;
		if (typeof target.scrollIntoView === 'function') {
			target.scrollIntoView({ block: 'nearest', inline: 'nearest' });
		}
	}

	function scheduleFocusedIntoView(target?: HTMLElement | null) {
		const el =
			target ??
			(typeof document !== 'undefined' ? (document.activeElement as HTMLElement | null) : null);
		if (!open || !dialogEl || !el || !dialogEl.contains(el) || el === dialogEl) return;

		clearPendingFocusScroll();
		if (typeof requestAnimationFrame === 'function') {
			focusScrollRafId = requestAnimationFrame(() => {
				focusScrollRafId = null;
				scrollTargetIntoView(el);
			});
		}
		focusScrollTimeoutId = setTimeout(() => {
			focusScrollTimeoutId = null;
			scrollTargetIntoView(el);
		}, 120);
	}

	function close() {
		if (isClosing) return;

		if (beforeClose && !beforeClose()) {
			open = true;
			return;
		}

		const prefersReducedMotion =
			typeof window !== 'undefined' &&
			window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		if (prefersReducedMotion || !dialogEl?.open) {
			open = false;
			overlayStack.unregister(modalId);
			if (dialogEl?.open) {
				dialogEl.close();
			}
			onclose?.();
			return;
		}

		isClosing = true;
		overlayStack.unregister(modalId);

		closeTimeoutId = setTimeout(() => {
			isClosing = false;
			open = false;
			if (dialogEl?.open) {
				dialogEl.close();
			}
			onclose?.();
			closeTimeoutId = null;
		}, 250);
	}

	$effect(() => {
		if (typeof window === 'undefined' || !dialogEl) return;

		if (open) {
			if (closeTimeoutId) {
				clearTimeout(closeTimeoutId);
				closeTimeoutId = null;
			}
			isClosing = false;
			previousActiveElement = document.activeElement as HTMLElement | null;

			if (!dialogEl.open) {
				dialogEl.showModal();
			}

			overlayStack.register({
				id: modalId,
				type: 'modal',
				element: dialogEl,
				close,
				closeOnEscape,
				closeOnClickOutside,
				closeOnBack,
				restoreFocusEl: previousActiveElement
			});

			const vv = window.visualViewport;
			const updateVisualViewport = () => {
				if (!vv) {
					vvTopPx = undefined;
					vvBottomPx = undefined;
					vvHeightPx = undefined;
					isKeyboardOpen = false;
					return;
				}

				const top = Math.max(0, Math.round(vv.offsetTop));
				const height = Math.max(0, Math.round(vv.height));
				const bottom = Math.max(0, Math.round(window.innerHeight - (vv.offsetTop + vv.height)));
				const viewportConstrained = vv.height < window.innerHeight - 2 || top > 0 || bottom > 2;
				const keyboardDetected = window.innerHeight - vv.height > 100 || bottom > 100;

				vvTopPx = viewportConstrained ? `${top}px` : undefined;
				vvBottomPx = viewportConstrained ? `${bottom}px` : undefined;
				vvHeightPx = viewportConstrained ? `${height}px` : undefined;
				isKeyboardOpen = keyboardDetected;

				if (keyboardDetected) {
					scheduleFocusedIntoView();
				}
			};

			updateVisualViewport();
			vv?.addEventListener('resize', updateVisualViewport);
			vv?.addEventListener('scroll', updateVisualViewport);

			return () => {
				vv?.removeEventListener('resize', updateVisualViewport);
				vv?.removeEventListener('scroll', updateVisualViewport);
				clearPendingFocusScroll();
				vvTopPx = undefined;
				vvBottomPx = undefined;
				vvHeightPx = undefined;
				isKeyboardOpen = false;
			};
		} else {
			const currentlyClosing = untrack(() => isClosing);
			if (dialogEl.open && !currentlyClosing) {
				if (beforeClose && !beforeClose()) {
					open = true;
					return;
				}
				close();
			}
		}
	});

	onDestroy(() => {
		clearPendingFocusScroll();
		if (closeTimeoutId) {
			clearTimeout(closeTimeoutId);
			closeTimeoutId = null;
		}
		overlayStack.unregister(modalId);
		if (dialogEl?.open) {
			dialogEl.close();
		}
	});

	function handleFocusIn(e: FocusEvent) {
		if (typeof HTMLElement !== 'undefined' && e.target instanceof HTMLElement) {
			scheduleFocusedIntoView(e.target);
		}
	}

	function handleDialogClick(e: MouseEvent) {
		// O elemento <dialog> recebe o clique direto quando o usuário clica na área do ::backdrop
		if (e.target === dialogEl && closeOnClickOutside) {
			// Se um popover/select interno foi fechado neste mesmo gesto, consome e protege o modal
			if (overlayStack.consumeChildDismiss()) return;

			// Se o elemento ativo for um input ou textarea dentro do modal, o primeiro clique no backdrop
			// apenas desfaz o foco (recolhe o teclado virtual no mobile) e preserva o modal aberto
			const activeEl = document.activeElement;
			if (
				activeEl &&
				dialogEl.contains(activeEl) &&
				(activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA')
			) {
				(activeEl as HTMLElement).blur();
				return;
			}

			if (!overlayStack.isTop(modalId)) return;
			close();
		}
	}

	function handleCancel(e: Event) {
		e.preventDefault();

		if (!overlayStack.isTop(modalId) || !closeOnEscape) {
			return;
		}

		close();
	}
</script>

<dialog
	bind:this={dialogEl}
	id={modalId}
	class="modal-dialog {size} {className}"
	class:fixed-height={fixedHeight}
	class:is-closing={isClosing}
	class:closing={isClosing}
	class:is-keyboard-open={isKeyboardOpen}
	aria-labelledby={title ? titleId : undefined}
	aria-label={!title ? ariaLabel || i18n.t('document.title') : undefined}
	onclick={handleDialogClick}
	oncancel={handleCancel}
	onfocusin={handleFocusIn}
	style:--modal-vv-top={vvTopPx}
	style:--modal-vv-bottom={vvBottomPx}
	style:--modal-vv-height={vvHeightPx}
	{style}
	{...restProps}
>
	<div class="modal-card">
		{#if header || title || showCloseButton}
			<header class="modal-header">
				{#if title}
					<Heading
						level={2}
						size="md"
						weight="semibold"
						id={titleId}
						class="modal-title"
						text={title}
					/>
				{/if}

				{#if header}
					{@render header(close)}
				{:else if showCloseButton}
					<IconButton
						variant="ghost-danger"
						size="sm"
						label={closeLabel || i18n.t('dialog.close')}
						onclick={close}
					>
						<X size={16} />
					</IconButton>
				{/if}
			</header>
		{/if}

		{#if children}
			<div class="modal-body" class:scrollable>
				{@render children(close)}
			</div>
		{/if}

		{#if footer}
			<footer class="modal-footer">
				{@render footer(close)}
			</footer>
		{/if}
	</div>
</dialog>

<style>
	.modal-dialog {
		top: var(--modal-vv-top, 0px);
		bottom: var(--modal-vv-bottom, 0px);
		margin: auto;
		padding: 0;
		border: var(--border-width) solid var(--border-color);
		border-radius: var(--radius-xs);
		background-color: var(--bg-elevated);
		color: var(--text-primary);
		box-shadow: var(--shadow-lg);
		box-sizing: border-box;
		overflow: visible;
		max-height: calc(var(--modal-vv-height, 100dvh) - var(--space-2xl) * 2);
	}

	.modal-dialog.fixed-height:not(.full) {
		height: calc(var(--modal-vv-height, 100dvh) - var(--space-2xl) * 2);
	}

	.modal-dialog::backdrop {
		background-color: var(--bg-overlay);
	}

	.modal-dialog[open]:not(.is-closing)::backdrop {
		animation: backdrop-in var(--duration-base) var(--ease-standard);
	}

	.modal-dialog[open].is-closing::backdrop {
		animation: backdrop-out var(--duration-base) var(--ease-standard) forwards;
	}

	.modal-dialog[open]:not(.is-closing) {
		display: flex;
		flex-direction: column;
		animation: modal-in var(--duration-base) var(--ease-decelerate);
	}

	.modal-dialog[open].is-closing,
	.modal-dialog[open].closing {
		display: flex;
		flex-direction: column;
		animation: modal-out var(--duration-base) var(--ease-standard) forwards;
		pointer-events: none;
	}

	.modal-dialog[open].is-closing *,
	.modal-dialog[open].closing * {
		pointer-events: none;
	}

	/* Larguras padronizadas baseadas na escala fluida */
	.sm {
		width: min(calc(var(--base) * 22), calc(100vw - var(--space-md) * 2));
	}

	.md {
		width: min(calc(var(--base) * 32), calc(100vw - var(--space-md) * 2));
	}

	.lg {
		width: min(calc(var(--base) * 44), calc(100vw - var(--space-md) * 2));
	}

	.xl {
		width: min(calc(var(--base) * 58), calc(100vw - var(--space-md) * 2));
	}

	.full {
		width: calc(100vw - var(--space-md) * 2);
		height: calc(var(--modal-vv-height, 100dvh) - var(--space-md) * 2);
		max-height: none;
	}

	.modal-card {
		display: flex;
		flex-direction: column;
		flex: 1 1 auto;
		min-height: 0;
		max-height: 100%;
		width: 100%;
		height: 100%;
		box-sizing: border-box;
		overflow: visible;
	}

	.modal-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-sm);
		padding: var(--space-sm) var(--space-md);
		border-bottom: var(--border-width) solid var(--border-color);
		border-top-left-radius: var(--radius-xs);
		border-top-right-radius: var(--radius-xs);
		background-color: var(--bg-primary);
		box-sizing: border-box;
		flex-shrink: 0;
	}

	.modal-body {
		position: relative;
		z-index: var(--layer-content);
		padding: var(--space-md);
		overflow: visible;
		flex: 1 1 auto;
		box-sizing: border-box;
		font-family: var(--font-sans);
		font-size: var(--text-sm);
		color: var(--text-primary);
		line-height: 1.5;
	}

	.modal-dialog.is-keyboard-open .modal-body,
	.modal-body.scrollable {
		min-height: 0;
		overflow-y: auto;
		overflow-x: hidden;
		overscroll-behavior: contain;
	}

	.modal-footer {
		position: relative;
		z-index: var(--layer-base);
		display: flex;
		align-items: center;
		justify-content: flex-end;
		gap: var(--space-xs);
		padding: var(--space-sm) var(--space-md);
		border-top: var(--border-width) solid var(--border-color);
		border-bottom-left-radius: var(--radius-xs);
		border-bottom-right-radius: var(--radius-xs);
		background-color: var(--bg-primary);
		box-sizing: border-box;
		flex-shrink: 0;
	}

	@keyframes modal-in {
		from {
			opacity: 0;
			transform: scale(0.97);
		}
		to {
			opacity: 1;
			transform: scale(1);
		}
	}

	@keyframes modal-out {
		from {
			opacity: 1;
			transform: scale(1);
		}
		to {
			opacity: 0;
			transform: scale(0.97);
		}
	}

	@keyframes backdrop-in {
		from {
			opacity: 0;
		}
		to {
			opacity: 1;
		}
	}

	@keyframes backdrop-out {
		from {
			opacity: 1;
		}
		to {
			opacity: 0;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.modal-dialog[open],
		.modal-dialog[open].is-closing {
			animation: none;
		}

		.modal-dialog[open]::backdrop,
		.modal-dialog[open].is-closing::backdrop {
			animation: none;
		}
	}
</style>
