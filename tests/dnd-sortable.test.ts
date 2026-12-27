import { describe, it, expect, vi } from 'vitest';
import { render } from 'svelte/server';
import fs from 'node:fs';
import path from 'node:path';
import { DragHandle, createSortableList } from '$lib/index.js';
import SortableTestFixture from './SortableTestFixture.svelte';

describe('DragHandle & Vertical SortableList System', () => {
	it('renders DragHandle via IconButton with DotsSixVertical, compact mode, and plain variant', () => {
		const result = render(DragHandle, {
			props: {
				ariaLabel: 'Mover faixa',
				size: 'sm',
				variant: 'plain'
			}
		});

		expect(result.body).toContain('<button');
		expect(result.body).toContain('type="button"');
		expect(result.body).toContain('drag-handle');
		expect(result.body).toContain('compact');
		expect(result.body).toContain('plain');
		expect(result.body).toContain('sm');
		expect(result.body).toContain('aria-label="Mover faixa"');
		expect(result.body).toContain('title="Mover faixa"');
		expect(result.body).toContain('<svg');
		expect(result.body).toContain('<circle');
	});

	it('renders SortableList (role="list") and SortableItem (role="listitem") with nested DragHandle', () => {
		const result = render(SortableTestFixture, {
			props: {
				items: ['Intro', 'Momento 1', 'Momento 2']
			}
		});

		expect(result.body).toContain('role="list"');
		expect(result.body).toContain('role="listitem"');
		expect(result.body).toContain('data-sortable-item=""');
		expect(result.body).toContain('data-index="0"');
		expect(result.body).toContain('data-index="2"');
		expect(result.body).toContain('aria-label="Reordenar Intro"');
	});

	it('enforces exact keyboard ArrowUp / ArrowDown bounds against real item count', () => {
		const onReorder = vi.fn();
		const ctrl = createSortableList({
			onReorder,
			getItemCount: () => 3
		});

		const makeKeyEvent = (key: string) => {
			const preventDefault = vi.fn();
			return { key, preventDefault } as unknown as KeyboardEvent & {
				preventDefault: ReturnType<typeof vi.fn>;
			};
		};

		// ArrowUp on index 0: blocked at lower bound
		const upFirst = makeKeyEvent('ArrowUp');
		ctrl.getHandleProps(0).onkeydown(upFirst);
		expect(upFirst.preventDefault).toHaveBeenCalledOnce();
		expect(onReorder).not.toHaveBeenCalled();

		// ArrowDown on index 2 (last item): blocked at upper bound
		const downLast = makeKeyEvent('ArrowDown');
		ctrl.getHandleProps(2).onkeydown(downLast);
		expect(downLast.preventDefault).toHaveBeenCalledOnce();
		expect(onReorder).not.toHaveBeenCalled();

		// Valid ArrowDown on index 0 -> (0, 1)
		const downFirst = makeKeyEvent('ArrowDown');
		ctrl.getHandleProps(0).onkeydown(downFirst);
		expect(onReorder).toHaveBeenCalledWith(0, 1);

		// Valid ArrowUp on index 2 -> (2, 1)
		const upLast = makeKeyEvent('ArrowUp');
		ctrl.getHandleProps(2).onkeydown(upLast);
		expect(onReorder).toHaveBeenCalledWith(2, 1);
	});

	it('manages pointer capture, 25% dropTargetIndex threshold (down and up), and pointerup / pointercancel cleanly', () => {
		const onReorder = vi.fn();
		const mockItems = [
			{ getBoundingClientRect: () => ({ top: 0, height: 40 }) }, // up threshold: 30
			{ getBoundingClientRect: () => ({ top: 40, height: 40 }) }, // down threshold: 50, up: 70
			{ getBoundingClientRect: () => ({ top: 80, height: 40 }) } // down threshold: 90
		];

		const mockListEl = {
			querySelectorAll: () => mockItems
		} as unknown as HTMLElement;

		const ctrl = createSortableList({
			onReorder,
			getListElement: () => mockListEl
		});

		const setPointerCapture = vi.fn();
		const releasePointerCapture = vi.fn();
		const focus = vi.fn();
		const mockHandle = {
			setPointerCapture,
			releasePointerCapture,
			hasPointerCapture: () => true,
			focus
		};

		const handle0 = ctrl.getHandleProps(0);

		handle0.onpointerdown({
			pointerId: 7,
			pointerType: 'touch',
			button: 0,
			clientY: 15,
			currentTarget: mockHandle,
			preventDefault: vi.fn()
		} as unknown as PointerEvent);

		expect(ctrl.draggingIndex).toBe(0);
		expect(ctrl.dropTargetIndex).toBe(0);
		expect(setPointerCapture).toHaveBeenCalledWith(7);

		// Before 25% of item 1 (top 40 + 10 = 50) -> stays at 0
		handle0.onpointermove({
			pointerId: 7,
			clientY: 45
		} as unknown as PointerEvent);
		expect(ctrl.dropTargetIndex).toBe(0);

		// At/past 25% of item 1 (50) -> target becomes 1 (even before midpoint 60)
		handle0.onpointermove({
			pointerId: 7,
			clientY: 50
		} as unknown as PointerEvent);
		expect(ctrl.dropTargetIndex).toBe(1);

		// Release -> triggers onReorder(0, 1) and resets state
		handle0.onpointerup({
			pointerId: 7,
			currentTarget: mockHandle
		} as unknown as PointerEvent);

		expect(releasePointerCapture).toHaveBeenCalledWith(7);
		expect(ctrl.draggingIndex).toBeNull();
		expect(ctrl.dropTargetIndex).toBeNull();
		expect(onReorder).toHaveBeenCalledExactlyOnceWith(0, 1);

		// Dragging up from item 2: before 25% from bottom of item 1 (70) stays 2, at 70 switches to 1
		onReorder.mockClear();
		const handle2 = ctrl.getHandleProps(2);
		handle2.onpointerdown({
			pointerId: 9,
			pointerType: 'mouse',
			button: 0,
			clientY: 100,
			currentTarget: mockHandle,
			preventDefault: vi.fn()
		} as unknown as PointerEvent);
		handle2.onpointermove({
			pointerId: 9,
			clientY: 75
		} as unknown as PointerEvent);
		expect(ctrl.dropTargetIndex).toBe(2);
		handle2.onpointermove({
			pointerId: 9,
			clientY: 70
		} as unknown as PointerEvent);
		expect(ctrl.dropTargetIndex).toBe(1);
		handle2.onpointerup({
			pointerId: 9,
			currentTarget: mockHandle
		} as unknown as PointerEvent);
		expect(onReorder).toHaveBeenCalledExactlyOnceWith(2, 1);

		// Start another drag and cancel -> should NOT call onReorder
		onReorder.mockClear();
		handle0.onpointerdown({
			pointerId: 8,
			pointerType: 'touch',
			button: 0,
			clientY: 15,
			currentTarget: mockHandle,
			preventDefault: vi.fn()
		} as unknown as PointerEvent);
		handle0.onpointermove({
			pointerId: 8,
			clientY: 92
		} as unknown as PointerEvent);
		expect(ctrl.dropTargetIndex).toBe(2);

		handle0.onpointercancel({
			pointerId: 8,
			currentTarget: mockHandle
		} as unknown as PointerEvent);
		expect(ctrl.draggingIndex).toBeNull();
		expect(ctrl.dropTargetIndex).toBeNull();
		expect(onReorder).not.toHaveBeenCalled();
	});

	it('keeps active drag alive on lostpointercapture, handles window fallback & auto-scroll, and cleans up on cancelDrag', () => {
		const onReorder = vi.fn();
		const windowListeners = new Map<string, Set<EventListenerOrEventListenerObject>>();
		let nextRafId = 1;
		const cancelledRafIds: number[] = [];

		vi.stubGlobal('window', {
			addEventListener: (type: string, listener: EventListenerOrEventListenerObject) => {
				if (!windowListeners.has(type)) windowListeners.set(type, new Set());
				windowListeners.get(type)!.add(listener);
			},
			removeEventListener: (type: string, listener: EventListenerOrEventListenerObject) => {
				windowListeners.get(type)?.delete(listener);
			}
		});

		const mockScrollParent = {
			scrollTop: 20,
			scrollHeight: 600,
			clientHeight: 200,
			getBoundingClientRect: () => ({ top: 0, bottom: 200, height: 200 })
		};

		vi.stubGlobal('getComputedStyle', () => ({ overflowY: 'auto' }));
		vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => {
			void cb;
			return nextRafId++;
		});
		vi.stubGlobal('cancelAnimationFrame', (id: number) => {
			cancelledRafIds.push(id);
		});

		try {
			const mockItems = [
				{ getBoundingClientRect: () => ({ top: 0, height: 60 }) },
				{ getBoundingClientRect: () => ({ top: 60, height: 60 }) },
				{ getBoundingClientRect: () => ({ top: 120, height: 60 }) }
			];
			const mockListEl = {
				parentElement: mockScrollParent,
				querySelectorAll: () => mockItems
			} as unknown as HTMLElement;

			const ctrl = createSortableList({
				onReorder,
				getListElement: () => mockListEl
			});

			const mockHandle = {
				setPointerCapture: vi.fn(),
				releasePointerCapture: vi.fn(),
				hasPointerCapture: () => false
			};

			const handle0 = ctrl.getHandleProps(0);
			handle0.onpointerdown({
				pointerId: 3,
				pointerType: 'touch',
				button: 0,
				clientY: 20,
				currentTarget: mockHandle,
				preventDefault: vi.fn()
			} as unknown as PointerEvent);

			expect(windowListeners.get('pointermove')?.size).toBe(1);
			expect(windowListeners.get('pointerup')?.size).toBe(1);
			expect(windowListeners.get('pointercancel')?.size).toBe(1);
			expect(windowListeners.get('touchmove')?.size).toBe(1);

			// lostpointercapture on mobile scroll parent must NOT abort drag prematurely
			handle0.onlostpointercapture({ pointerId: 3 } as unknown as PointerEvent);
			expect(ctrl.draggingIndex).toBe(0);

			// Moving near bottom edge (clientY=190 inside 200px viewport) schedules edge auto-scroll rAF
			const preventDefault = vi.fn();
			handle0.onpointermove({
				pointerId: 3,
				clientY: 190,
				preventDefault
			} as unknown as PointerEvent);
			expect(preventDefault).toHaveBeenCalled();
			expect(ctrl.dropTargetIndex).toBe(2);
			expect(nextRafId).toBe(2);

			// cancelDrag (called on unmount) removes all window listeners and cancels pending rAF
			ctrl.cancelDrag();
			expect(ctrl.draggingIndex).toBeNull();
			expect(cancelledRafIds).toEqual([1]);
			expect(windowListeners.get('pointermove')?.size).toBe(0);
			expect(windowListeners.get('pointerup')?.size).toBe(0);
			expect(windowListeners.get('pointercancel')?.size).toBe(0);
			expect(windowListeners.get('touchmove')?.size).toBe(0);
			expect(onReorder).not.toHaveBeenCalled();
		} finally {
			vi.unstubAllGlobals();
		}
	});

	it('keeps SortableItem card at full opacity when disabled so only DragHandle dims', () => {
		const source = fs.readFileSync(
			path.resolve('src/lib/components/layout/SortableItem.svelte'),
			'utf8'
		);
		expect(source).not.toMatch(/\.sortable-item\.disabled\s*\{[^}]*opacity:/);
	});
});
