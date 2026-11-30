import type {
	SortableHandleProps,
	SortableListController,
	SortableListOptions
} from '$lib/types/layout.js';

export const SORTABLE_LIST_CONTEXT_KEY = Symbol('shellfish-sortable-list');
export const SORTABLE_ITEM_CONTEXT_KEY = Symbol('shellfish-sortable-item');

/**
 * Creates a reactive Svelte 5 vertical Drag-and-Drop list controller using pointer capture
 * and keyboard arrow navigation.
 */
export function createSortableList(options: SortableListOptions): SortableListController {
	let draggingIndex = $state<number | null>(null);
	let dropTargetIndex = $state<number | null>(null);
	let activePointerId: number | null = null;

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

		const midpoints = items.map((el) => {
			const rect = el.getBoundingClientRect();
			return rect.top + rect.height / 2;
		});

		let target = fromIndex;
		if (clientY > midpoints[fromIndex]) {
			for (let i = fromIndex + 1; i < items.length; i++) {
				if (clientY >= midpoints[i]) {
					target = i;
				}
			}
		} else if (clientY < midpoints[fromIndex]) {
			for (let i = fromIndex - 1; i >= 0; i--) {
				if (clientY <= midpoints[i]) {
					target = i;
				}
			}
		}

		return target;
	}

	function resetState() {
		draggingIndex = null;
		dropTargetIndex = null;
		activePointerId = null;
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

	function getHandleProps(index: number, itemDisabled = false): SortableHandleProps {
		return {
			onpointerdown(event: PointerEvent) {
				if (itemDisabled || options.isDisabled?.()) return;
				if (event.pointerType === 'mouse' && event.button !== 0) return;

				event.preventDefault();
				const handleEl = event.currentTarget as HTMLElement | null;
				handleEl?.focus();

				activePointerId = event.pointerId;
				draggingIndex = index;
				dropTargetIndex = index;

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
				const nextTarget = computeTargetIndex(event.clientY, draggingIndex);
				if (nextTarget !== null) {
					dropTargetIndex = nextTarget;
				}
			},

			onpointerup(event: PointerEvent) {
				if (draggingIndex === null || activePointerId !== event.pointerId) return;
				const from = draggingIndex;
				const to = dropTargetIndex;

				safeReleaseCapture(event.currentTarget, event.pointerId);
				resetState();

				if (to !== null && from !== to) {
					options.onReorder(from, to);
				}
			},

			onpointercancel(event: PointerEvent) {
				if (activePointerId !== null && activePointerId !== event.pointerId) return;
				safeReleaseCapture(event.currentTarget, event.pointerId);
				resetState();
			},

			onlostpointercapture(event: PointerEvent) {
				if (activePointerId !== null && activePointerId === event.pointerId) {
					resetState();
				}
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
