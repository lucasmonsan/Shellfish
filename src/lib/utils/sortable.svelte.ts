import type {
	SortableHandleProps,
	SortableListController,
	SortableListOptions
} from '$lib/types/layout.js';

export const SORTABLE_LIST_CONTEXT_KEY = Symbol('shellfish-sortable-list');
export const SORTABLE_ITEM_CONTEXT_KEY = Symbol('shellfish-sortable-item');

const AUTO_SCROLL_EDGE_MAX_PX = 48;
const AUTO_SCROLL_EDGE_MIN_PX = 24;
const AUTO_SCROLL_MAX_STEP_PX = 12;

/**
 * Finds the closest vertically scrollable ancestor element for auto-scrolling during drag.
 */
function findScrollParent(el: HTMLElement | undefined): HTMLElement | null {
	if (!el || typeof window === 'undefined' || typeof getComputedStyle !== 'function') {
		return null;
	}

	let current: HTMLElement | null = el.parentElement;
	while (current) {
		const style = getComputedStyle(current);
		const overflowY = style.overflowY;
		if (
			(overflowY === 'auto' || overflowY === 'scroll' || overflowY === 'overlay') &&
			current.scrollHeight > current.clientHeight
		) {
			return current;
		}
		current = current.parentElement;
	}

	return null;
}

/**
 * Creates a reactive Svelte 5 vertical Drag-and-Drop list controller using pointer capture,
 * window pointer fallbacks, edge auto-scroll, and keyboard arrow navigation.
 */
export function createSortableList(options: SortableListOptions): SortableListController {
	let draggingIndex = $state<number | null>(null);
	let dropTargetIndex = $state<number | null>(null);
	let activePointerId: number | null = null;
	let activeHandleEl: HTMLElement | null = null;
	let lastClientY: number | null = null;
	let rafId: number | null = null;
	let listenersAttached = false;

	function getItems(): HTMLElement[] {
		const listEl = options.getListElement?.();
		if (!listEl) return [];
		return Array.from(listEl.querySelectorAll<HTMLElement>(':scope > [data-sortable-item]'));
	}

	function resolveTotalItems(): number {
		if (options.getItemCount) {
			return options.getItemCount();
		}
		return getItems().length;
	}

	function computeTargetIndex(clientY: number, fromIndex: number): number | null {
		const items = getItems();
		if (items.length === 0 || fromIndex < 0 || fromIndex >= items.length) {
			return null;
		}

		const rects = items.map((el) => el.getBoundingClientRect());
		let target = fromIndex;

		for (let i = fromIndex + 1; i < rects.length; i++) {
			const enterDownThreshold = rects[i].top + rects[i].height * 0.25;
			if (clientY >= enterDownThreshold) {
				target = i;
			}
		}

		if (target === fromIndex) {
			for (let i = fromIndex - 1; i >= 0; i--) {
				const enterUpThreshold = rects[i].top + rects[i].height * 0.75;
				if (clientY <= enterUpThreshold) {
					target = i;
				}
			}
		}

		return target;
	}

	function computeScrollDelta(clientY: number, scrollParent: HTMLElement): number {
		const rect = scrollParent.getBoundingClientRect();
		if (rect.height <= 0) return 0;

		const edgeSize = Math.min(
			AUTO_SCROLL_EDGE_MAX_PX,
			Math.max(AUTO_SCROLL_EDGE_MIN_PX, rect.height * 0.2)
		);

		if (clientY < rect.top + edgeSize && scrollParent.scrollTop > 0) {
			const intensity = Math.min(1, Math.max(0, (rect.top + edgeSize - clientY) / edgeSize));
			return -Math.max(1, Math.round(intensity * AUTO_SCROLL_MAX_STEP_PX));
		}

		const maxScrollTop = scrollParent.scrollHeight - scrollParent.clientHeight;
		if (clientY > rect.bottom - edgeSize && scrollParent.scrollTop < maxScrollTop) {
			const intensity = Math.min(1, Math.max(0, (clientY - (rect.bottom - edgeSize)) / edgeSize));
			return Math.max(1, Math.round(intensity * AUTO_SCROLL_MAX_STEP_PX));
		}

		return 0;
	}

	function stopAutoScroll() {
		if (rafId !== null && typeof cancelAnimationFrame === 'function') {
			cancelAnimationFrame(rafId);
		}
		rafId = null;
	}

	function tickAutoScroll() {
		rafId = null;
		if (draggingIndex === null || lastClientY === null) return;

		const scrollParent = findScrollParent(options.getListElement?.());
		if (!scrollParent) return;

		const delta = computeScrollDelta(lastClientY, scrollParent);
		if (delta === 0) return;

		scrollParent.scrollTop += delta;

		const nextTarget = computeTargetIndex(lastClientY, draggingIndex);
		if (nextTarget !== null) {
			dropTargetIndex = nextTarget;
		}

		if (typeof requestAnimationFrame === 'function') {
			rafId = requestAnimationFrame(tickAutoScroll);
		}
	}

	function updateEdgeAutoScroll(clientY: number) {
		lastClientY = clientY;
		if (draggingIndex === null || typeof requestAnimationFrame !== 'function') return;

		const scrollParent = findScrollParent(options.getListElement?.());
		if (!scrollParent) {
			stopAutoScroll();
			return;
		}

		const delta = computeScrollDelta(clientY, scrollParent);
		if (delta !== 0) {
			if (rafId === null) {
				rafId = requestAnimationFrame(tickAutoScroll);
			}
		} else {
			stopAutoScroll();
		}
	}

	function safeReleaseCapture(target: EventTarget | null, pointerId: number) {
		const el = target as HTMLElement | null;
		if (el && typeof el.releasePointerCapture === 'function') {
			try {
				if (typeof el.hasPointerCapture !== 'function' || el.hasPointerCapture(pointerId)) {
					el.releasePointerCapture(pointerId);
				}
			} catch {
				// Ignora caso a captura já tenha sido liberada pelo navegador
			}
		}
	}

	function onWindowPointerMove(event: PointerEvent) {
		if (draggingIndex === null || activePointerId !== event.pointerId) return;
		event.preventDefault();
		const nextTarget = computeTargetIndex(event.clientY, draggingIndex);
		if (nextTarget !== null) {
			dropTargetIndex = nextTarget;
		}
		updateEdgeAutoScroll(event.clientY);
	}

	function onWindowPointerUp(event: PointerEvent) {
		if (draggingIndex === null || activePointerId !== event.pointerId) return;
		finishDrag(activeHandleEl ?? event.currentTarget, event.pointerId);
	}

	function onWindowPointerCancel(event: PointerEvent) {
		if (activePointerId !== null && activePointerId !== event.pointerId) return;
		safeReleaseCapture(activeHandleEl ?? event.currentTarget, event.pointerId);
		resetState();
	}

	function onWindowTouchMove(event: TouchEvent) {
		if (draggingIndex !== null && event.cancelable) {
			event.preventDefault();
		}
	}

	function attachGlobalListeners() {
		if (listenersAttached || typeof window === 'undefined') return;
		listenersAttached = true;
		window.addEventListener('pointermove', onWindowPointerMove, { passive: false });
		window.addEventListener('pointerup', onWindowPointerUp);
		window.addEventListener('pointercancel', onWindowPointerCancel);
		window.addEventListener('touchmove', onWindowTouchMove, { passive: false });
	}

	function detachGlobalListeners() {
		if (!listenersAttached || typeof window === 'undefined') return;
		listenersAttached = false;
		window.removeEventListener('pointermove', onWindowPointerMove);
		window.removeEventListener('pointerup', onWindowPointerUp);
		window.removeEventListener('pointercancel', onWindowPointerCancel);
		window.removeEventListener('touchmove', onWindowTouchMove);
	}

	function resetState() {
		stopAutoScroll();
		detachGlobalListeners();
		if (activeHandleEl !== null && activePointerId !== null) {
			safeReleaseCapture(activeHandleEl, activePointerId);
		}
		draggingIndex = null;
		dropTargetIndex = null;
		activePointerId = null;
		activeHandleEl = null;
		lastClientY = null;
	}

	function finishDrag(target: EventTarget | null, pointerId: number) {
		if (draggingIndex === null || activePointerId !== pointerId) return;
		const from = draggingIndex;
		const to = dropTargetIndex;

		safeReleaseCapture(target ?? activeHandleEl, pointerId);
		resetState();

		if (to !== null && from !== to) {
			options.onReorder(from, to);
		}
	}

	function getHandleProps(index: number, itemDisabled = false): SortableHandleProps {
		return {
			onpointerdown(event: PointerEvent) {
				if (itemDisabled || options.isDisabled?.()) return;
				if (event.pointerType === 'mouse' && event.button !== 0) return;

				event.preventDefault();
				const handleEl = event.currentTarget as HTMLElement | null;

				activePointerId = event.pointerId;
				activeHandleEl = handleEl;
				draggingIndex = index;
				dropTargetIndex = index;
				lastClientY = event.clientY;

				attachGlobalListeners();

				if (handleEl && typeof handleEl.setPointerCapture === 'function') {
					try {
						handleEl.setPointerCapture(event.pointerId);
					} catch {
						// Ignora em ambientes sintéticos sem suporte a pointer capture
					}
				}
			},

			onpointermove(event: PointerEvent) {
				if (draggingIndex === null || activePointerId !== event.pointerId) return;
				event.preventDefault?.();
				const nextTarget = computeTargetIndex(event.clientY, draggingIndex);
				if (nextTarget !== null) {
					dropTargetIndex = nextTarget;
				}
				updateEdgeAutoScroll(event.clientY);
			},

			onpointerup(event: PointerEvent) {
				finishDrag(event.currentTarget, event.pointerId);
			},

			onpointercancel(event: PointerEvent) {
				if (activePointerId !== null && activePointerId !== event.pointerId) return;
				safeReleaseCapture(event.currentTarget ?? activeHandleEl, event.pointerId);
				resetState();
			},

			onlostpointercapture() {
				// Mantém o arraste ativo via listeners em window se o container rolável liberar pointer capture
			},

			onkeydown(event: KeyboardEvent) {
				if (itemDisabled || options.isDisabled?.()) return;
				const total = resolveTotalItems();
				if (total <= 1) return;

				if (event.key === 'ArrowUp') {
					event.preventDefault();
					if (index > 0 && index < total) {
						options.onReorder(index, index - 1);
					}
				} else if (event.key === 'ArrowDown') {
					event.preventDefault();
					if (index >= 0 && index < total - 1) {
						options.onReorder(index, index + 1);
					}
				}
			}
		};
	}

	return {
		get draggingIndex() {
			return draggingIndex;
		},
		get dropTargetIndex() {
			return dropTargetIndex;
		},
		get disabled() {
			return Boolean(options.isDisabled?.());
		},
		getHandleProps,
		cancelDrag: resetState
	};
}
