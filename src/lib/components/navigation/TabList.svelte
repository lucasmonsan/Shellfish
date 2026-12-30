<script lang="ts">
	import { getContext, setContext } from 'svelte';
	import type { TabListProps } from '$lib/types/navigation.js';
	import {
		TABS_CONTEXT_KEY,
		TABLIST_CONTEXT_KEY,
		type TabsContext,
		type TabListContext
	} from './context.js';

	let {
		label,
		children,
		fullWidth = false,
		asNav = false,
		variant = 'default',
		class: className = '',
		...restProps
	}: TabListProps = $props();

	const tabsCtx = getContext<TabsContext | undefined>(TABS_CONTEXT_KEY);
	let entryValue = $state<string | undefined>(undefined);
	setContext<TabListContext>(TABLIST_CONTEXT_KEY, {
		getEntryValue: () => entryValue,
		getFullWidth: () => fullWidth,
		isBoxedHorizontal: () =>
			(tabsCtx?.getOrientation() ?? 'horizontal') === 'horizontal' && variant !== 'clean' && !asNav
	});
	let listElement = $state<HTMLElement | null>(null);
	let size = $derived(tabsCtx?.getSize() ?? 'md');

	// Recolhido, nenhuma aba teria tabindex 0: elege a primeira habilitada na ordem do DOM
	$effect(() => {
		const list = listElement;
		if (!list || !tabsCtx?.isCollapsed()) return;
		const update = () => {
			entryValue = list.querySelector<HTMLElement>('[role="tab"]:not([disabled])')?.dataset.value;
		};
		update();
		const observer = new MutationObserver(update);
		observer.observe(list, {
			subtree: true,
			childList: true,
			attributeFilter: ['disabled', 'data-value']
		});
		return () => observer.disconnect();
	});

	function handleKeydown(event: KeyboardEvent) {
		if (!tabsCtx || !listElement) return;

		const tabs = Array.from(
			listElement.querySelectorAll<HTMLElement>(
				'[role="tab"]:not([disabled]), a.tab:not(.disabled)'
			)
		);
		if (tabs.length === 0) return;

		const orientation = tabsCtx.getOrientation();
		const currentIndex = tabs.findIndex((t) => t === document.activeElement);

		let targetIndex = -1;

		if (orientation === 'horizontal') {
			if (event.key === 'ArrowRight') {
				targetIndex = currentIndex >= 0 ? (currentIndex + 1) % tabs.length : 0;
			} else if (event.key === 'ArrowLeft') {
				targetIndex =
					currentIndex >= 0 ? (currentIndex - 1 + tabs.length) % tabs.length : tabs.length - 1;
			}
		} else {
			if (event.key === 'ArrowDown') {
				targetIndex = currentIndex >= 0 ? (currentIndex + 1) % tabs.length : 0;
			} else if (event.key === 'ArrowUp') {
				targetIndex =
					currentIndex >= 0 ? (currentIndex - 1 + tabs.length) % tabs.length : tabs.length - 1;
			}
		}

		if (event.key === 'Home') {
			targetIndex = 0;
		} else if (event.key === 'End') {
			targetIndex = tabs.length - 1;
		}

		if (targetIndex >= 0) {
			event.preventDefault();
			const targetTab = tabs[targetIndex];
			targetTab.focus();
			if (tabsCtx.getActivation() === 'automatic') {
				const tabValue = targetTab.dataset.value;
				if (tabValue) {
					tabsCtx.selectTab(tabValue);
					if (targetTab instanceof HTMLAnchorElement) {
						targetTab.click();
					}
				}
			}
		}
	}
</script>

{#if asNav}
	<nav
		bind:this={listElement}
		aria-label={label}
		class="tablist as-nav {size} {tabsCtx?.getOrientation() ?? 'horizontal'} {className}"
		class:full-width={fullWidth}
		class:clean={variant === 'clean' || asNav}
		onkeydown={handleKeydown}
		{...restProps}
	>
		{@render children?.()}
	</nav>
{:else}
	<div
		bind:this={listElement}
		role="tablist"
		aria-label={label}
		aria-orientation={tabsCtx?.getOrientation() ?? 'horizontal'}
		class="tablist {size} {tabsCtx?.getOrientation() ?? 'horizontal'} {className}"
		class:full-width={fullWidth}
		class:clean={variant === 'clean'}
		onkeydown={handleKeydown}
		tabindex="-1"
		{...restProps}
	>
		{@render children?.()}
	</div>
{/if}

<style>
	.tablist {
		display: inline-flex;
		align-items: center;
		height: var(--control-height);
		gap: var(--space-xxs);
		padding: var(--space-xxs);
		background-color: var(--bg-secondary);
		border: var(--border-width) solid var(--border-color);
		border-radius: var(--radius-xs);
		box-sizing: border-box;
		overflow-x: auto;
		max-width: 100%;
	}

	.tablist.sm {
		height: var(--control-height-sm);
	}

	.tablist.md {
		height: var(--control-height);
	}

	.tablist.lg {
		height: var(--control-height-lg);
	}

	.tablist.clean,
	.tablist.as-nav {
		background-color: transparent;
		border: none;
		border-radius: 0;
		padding: var(--space-xxs) var(--space-none);
		height: auto;
	}

	.tablist.horizontal {
		grid-column: 1;
		grid-row: 1;
		flex-direction: row;
	}

	.tablist.vertical {
		grid-column: 1;
		grid-row: 1;
		flex-direction: column;
		align-items: stretch;
		height: auto;
	}

	.tablist.full-width {
		display: flex;
		width: 100%;
	}

	.tablist::-webkit-scrollbar {
		display: none;
	}

	.tablist {
		scrollbar-width: none;
	}
</style>
