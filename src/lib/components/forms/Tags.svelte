<script lang="ts">
	import type { TagsProps } from '$lib/types/forms.js';
	import Tag from './Tag.svelte';
	import { overlayStack } from '$lib/utils/overlay.svelte.js';
	import { getI18n } from '$lib/utils/i18n.svelte.js';

	let {
		tags = $bindable([]),
		options,
		allowCustom = false,
		maxTags,
		placeholder,
		size = 'md',
		invalid = false,
		disabled = false,
		block = true,
		id,
		label,
		ontagschange,
		class: className = '',
		...restProps
	}: TagsProps = $props();

	const i18n = getI18n();
	let resolvedPlaceholder = $derived(
		placeholder ?? i18n.t(options ? 'forms.tags_search_placeholder' : 'forms.tags_placeholder')
	);
	const uid = $props.id();
	const listboxId = `${uid}-listbox`;

	let inputValue = $state('');
	let inputEl = $state<HTMLInputElement>();

	const canAddMore = $derived(maxTags ? tags.length < maxTags : true);

	let rootEl = $state<HTMLDivElement>();
	let panelEl = $state<HTMLDivElement>();
	let open = $state(false);
	let activeIndex = $state(-1);
	const hasExternalLabel = $derived(Boolean(inputEl?.labels?.length));

	const optionByValue = $derived(new Map((options ?? []).map((o) => [o.value, o])));
	const available = $derived((options ?? []).filter((o) => !tags.includes(o.value)));
	const filtered = $derived(filterOptions(inputValue));
	const listOpen = $derived(Boolean(options) && open && canAddMore && !disabled);
	const emptyMessage = $derived.by(() => {
		if (filtered.length > 0) return '';
		if (options?.length && available.length === 0) return i18n.t('forms.tags_all_selected');
		return i18n.t('forms.tags_no_results');
	});

	/** Comparação sem acentos nem maiúsculas. */
	function normalize(text: string): string {
		return text.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase().trim();
	}

	function filterOptions(query: string) {
		const needle = normalize(query);
		return available.filter((o) => normalize(o.label).includes(needle));
	}

	function defaultActiveIndex(query: string): number {
		const needle = normalize(query);
		if (!needle) return -1;
		const matches = filterOptions(query);
		// Com texto livre, só destaca correspondência exata para Enter não trocar o que foi digitado
		return matches.findIndex((o) => !o.disabled && (!allowCustom || normalize(o.label) === needle));
	}

	function moveActive(direction: 1 | -1) {
		const len = filtered.length;
		let next = activeIndex < 0 && direction === -1 ? len : activeIndex;
		for (let i = 0; i < len; i++) {
			next = (next + direction + len) % len;
			if (!filtered[next].disabled) {
				activeIndex = next;
				return;
			}
		}
	}

	function openList() {
		if (!options || open) return;
		open = true;
		activeIndex = defaultActiveIndex(inputValue);
	}

	function closeList() {
		open = false;
		activeIndex = -1;
	}

	function choose(value: string) {
		if (optionByValue.get(value)?.disabled) return;
		addTag(value);
		inputValue = '';
		activeIndex = -1;
		inputEl?.focus();
	}

	function addCustom(text: string) {
		const needle = normalize(text);
		const match = options?.find((o) => normalize(o.label) === needle);
		if (match) choose(match.value);
		else addTag(text);
	}

	function handleInput(event: Event) {
		if (!options) return;
		open = true;
		activeIndex = defaultActiveIndex((event.currentTarget as HTMLInputElement).value);
	}

	/** Teclas próprias do modo com opções. Retorna true quando a tecla foi consumida. */
	function handleOptionsKeyDown(event: KeyboardEvent): boolean {
		if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
			event.preventDefault();
			openList();
			moveActive(event.key === 'ArrowDown' ? 1 : -1);
			return true;
		}
		if (event.key === 'Enter') {
			event.preventDefault();
			if (event.isComposing) return true;
			const active = listOpen ? filtered[activeIndex] : undefined;
			if (active) choose(active.value);
			else if (allowCustom) addCustom(inputValue);
			return true;
		}
		if (event.key === ',') {
			if (allowCustom) {
				event.preventDefault();
				addCustom(inputValue);
			}
			return true;
		}
		return false;
	}

	// Escape e clique fora fecham somente a lista, mesmo dentro de Modal ou Drawer
	$effect(() => {
		if (!listOpen) return;
		overlayStack.register({
			id: listboxId,
			type: 'popover',
			element: rootEl,
			close: closeList
		});
		return () => overlayStack.unregister(listboxId);
	});

	// A lista vai para a top layer (popover nativo), por isso não é cortada por ancestrais
	function positionList() {
		if (!rootEl || !panelEl) return;
		const rect = rootEl.getBoundingClientRect();
		const viewport = window.visualViewport;
		const viewTop = viewport?.offsetTop ?? 0;
		const viewBottom = viewTop + (viewport?.height ?? window.innerHeight);
		const below = viewBottom - rect.bottom;
		const above = rect.top - viewTop;
		const placeTop = below < panelEl.scrollHeight && above > below;
		const vertical = placeTop
			? `top: auto; bottom: ${window.innerHeight - rect.top}px;`
			: `top: ${rect.bottom}px; bottom: auto;`;
		panelEl.style.cssText = `left: ${rect.left}px; width: ${rect.width}px; ${vertical} --tags-list-available: ${Math.max(0, placeTop ? above : below)}px;`;
	}

	$effect(() => {
		const panel = panelEl;
		if (!listOpen || !panel || !rootEl) return;
		panel.showPopover();
		positionList();
		const observer = new ResizeObserver(positionList);
		observer.observe(rootEl);
		observer.observe(panel);
		window.addEventListener('resize', positionList, { passive: true });
		window.addEventListener('scroll', positionList, { passive: true, capture: true });
		window.visualViewport?.addEventListener('resize', positionList);
		return () => {
			observer.disconnect();
			window.removeEventListener('resize', positionList);
			window.removeEventListener('scroll', positionList, true);
			window.visualViewport?.removeEventListener('resize', positionList);
			if (panel.matches(':popover-open')) panel.hidePopover();
		};
	});

	$effect(() => {
		if (!listOpen || activeIndex < 0) return;
		panelEl
			?.querySelector(`#${CSS.escape(`${listboxId}-${activeIndex}`)}`)
			?.scrollIntoView({ block: 'nearest' });
	});

	function addTag(text: string) {
		const trimmed = text.trim();
		if (!trimmed || tags.includes(trimmed) || !canAddMore) {
			return;
		}

		tags = [...tags, trimmed];
		inputValue = '';
		ontagschange?.(tags);
	}

	function removeTag(index: number) {
		if (disabled) return;
		tags = tags.filter((_, i) => i !== index);
		ontagschange?.(tags);
		inputEl?.focus();
	}

	function handleKeyDown(event: KeyboardEvent) {
		if (disabled) return;
		if (options && handleOptionsKeyDown(event)) return;

		if (event.key === 'Enter' || event.key === ',') {
			event.preventDefault();
			addTag(inputValue);
		} else if (event.key === 'Backspace' && inputValue === '' && tags.length > 0) {
			event.preventDefault();
			removeTag(tags.length - 1);
		}
	}

	function handleContainerClick(event: MouseEvent) {
		if (disabled) return;
		const target = event.target as HTMLElement | null;
		if (!target?.closest('.remove-button')) {
			inputEl?.focus();
		}
	}
</script>

<div
	bind:this={rootEl}
	class="tag-input-container {size} {className}"
	class:block
	class:invalid
	class:disabled
	onclick={handleContainerClick}
	{...restProps}
>
	<div class="tags-wrapper">
		{#each tags as tag, index (tag)}
			<Tag
				{size}
				removable={!disabled}
				label={optionByValue.get(tag)?.label ?? tag}
				palette={optionByValue.get(tag)?.palette}
				onremove={() => removeTag(index)}
			/>
		{/each}

		{#if canAddMore && !disabled}
			<input
				bind:this={inputEl}
				{id}
				type="text"
				bind:value={inputValue}
				placeholder={tags.length === 0 ? resolvedPlaceholder : ''}
				aria-label={label || (options && hasExternalLabel ? undefined : resolvedPlaceholder)}
				aria-describedby={options ? restProps['aria-describedby'] : undefined}
				{disabled}
				aria-invalid={invalid ? 'true' : undefined}
				role={options ? 'combobox' : undefined}
				aria-expanded={options ? listOpen : undefined}
				aria-controls={options ? listboxId : undefined}
				aria-autocomplete={options ? 'list' : undefined}
				aria-activedescendant={listOpen && filtered[activeIndex]
					? `${listboxId}-${activeIndex}`
					: undefined}
				autocomplete={options ? 'off' : undefined}
				onfocus={openList}
				onclick={openList}
				onblur={closeList}
				oninput={handleInput}
				onkeydown={handleKeyDown}
			/>
		{/if}
	</div>

	{#if options}
		<!-- mousedown cancelado: o foco (e o teclado virtual) permanece no campo -->
		<div
			bind:this={panelEl}
			class="options-panel"
			data-size={size}
			popover="manual"
			role="presentation"
			onmousedown={(event) => event.preventDefault()}
		>
			<div
				id={listboxId}
				class="options-list"
				role="listbox"
				aria-label={label || i18n.t('forms.options')}
				aria-multiselectable="true"
			>
				{#each filtered as option, index (option.value)}
					<div
						id="{listboxId}-{index}"
						class="option {option.palette ? `palette-${option.palette}` : ''}"
						class:focused={activeIndex === index}
						role="option"
						tabindex="-1"
						aria-selected="false"
						aria-disabled={option.disabled ? 'true' : undefined}
						onclick={() => choose(option.value)}
						onkeydown={handleKeyDown}
					>
						{#if option.palette}
							<span class="swatch" aria-hidden="true"></span>
						{/if}
						<span class="option-label">{option.label}</span>
					</div>
				{/each}
			</div>
			<p class="options-empty" role="status">{listOpen ? emptyMessage : ''}</p>
		</div>
	{/if}
</div>

<style>
	.tag-input-container {
		display: inline-flex;
		align-items: center;
		position: relative;
		box-sizing: border-box;
		min-height: var(--control-height);
		border-radius: var(--radius-xs);
		border: var(--border-width) solid var(--border-color);
		background-color: var(--bg-input);
		color: var(--text-primary);
		font-family: var(--font-mono);
		font-size: var(--text-sm);
		padding: var(--space-xs);
		vertical-align: middle;
		cursor: text;
		transition:
			border-color var(--transition-fast),
			background-color var(--transition-fast),
			box-shadow var(--transition-fast);
	}

	.tag-input-container.block {
		width: 100%;
		display: flex;
	}

	/* Escala de Tamanhos */
	.sm {
		min-height: var(--control-height-sm);
		font-size: var(--text-xs);
		padding: var(--space-xxs);
		padding-top: max(var(--space-xxs), var(--field-plate-inset, var(--space-none)));
	}

	.md {
		min-height: var(--control-height);
		font-size: var(--text-sm);
		padding: var(--space-xs);
		padding-top: max(var(--space-xs), var(--field-plate-inset, var(--space-none)));
	}

	.lg {
		min-height: var(--control-height-lg);
		font-size: var(--text-md);
		padding: var(--space-sm);
		padding-top: max(var(--space-sm), var(--field-plate-inset, var(--space-none)));
	}

	.tags-wrapper {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-xxs);
		width: 100%;
	}

	input {
		flex: 1 1 0px;
		min-width: calc(var(--base) * 2);
		border: none;
		background: transparent;
		color: inherit;
		font-family: inherit;
		font-size: inherit;
		line-height: var(--leading-normal);
		outline: none;
		padding: 0 var(--space-xxs);
	}

	/* Interações */
	.tag-input-container:hover:not(.disabled):not(:has(input:focus-visible)) {
		border-color: var(--border-strong);
	}

	/* Foco Acessível */
	.tag-input-container:has(input:focus-visible):not(.disabled) {
		border-color: var(--color-primary);
		outline: none;
	}

	/* Estado Inválido */
	.tag-input-container.invalid {
		border-color: var(--color-danger);
	}

	.tag-input-container.invalid:has(input:focus-visible):not(.disabled) {
		border-color: var(--color-danger);
		outline: none;
	}

	/* Desabilitado */
	.tag-input-container.disabled {
		opacity: 0.5;
		cursor: not-allowed;
		background-color: var(--bg-secondary);
	}

	.tag-input-container.disabled input {
		cursor: not-allowed;
	}

	/* Lista de opções: mesmo visual da lista do Select */
	.options-panel {
		position: fixed;
		inset: auto;
		margin: 0;
		box-sizing: border-box;
		padding: var(--space-xxs);
		background-color: var(--bg-elevated);
		color: var(--text-primary);
		border: var(--border-width) solid var(--border-color);
		border-radius: var(--radius-xs);
		box-shadow: var(--shadow-md);
		font-family: var(--font-sans);
		font-size: var(--text-sm);
		line-height: var(--leading-normal);
		max-height: min(calc(var(--base) * 15), var(--tags-list-available));
		overflow-y: auto;
		cursor: default;
	}

	.options-panel[data-size='sm'] {
		font-size: var(--text-xs);
	}

	.options-panel[data-size='lg'] {
		font-size: var(--text-md);
	}

	.options-list {
		display: flex;
		flex-direction: column;
		gap: var(--space-xxs);
	}

	.option {
		display: flex;
		align-items: center;
		gap: var(--space-xs);
		box-sizing: border-box;
		min-height: var(--control-height-sm);
		padding: var(--space-xs) var(--space-sm);
		border-radius: var(--radius-xs);
		cursor: pointer;
		transition: background-color var(--transition-fast);
	}

	.option:hover:not([aria-disabled='true']),
	.option.focused {
		background-color: var(--bg-secondary);
	}

	.option[aria-disabled='true'] {
		opacity: 0.5;
		cursor: not-allowed;
	}

	.option-label {
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.swatch {
		width: var(--space-sm);
		height: var(--space-sm);
		flex-shrink: 0;
		border-radius: var(--radius-xs);
		background-color: var(--option-swatch);
	}

	.option.palette-terracotta {
		--option-swatch: var(--palette-terracotta);
	}

	.option.palette-amber {
		--option-swatch: var(--palette-amber);
	}

	.option.palette-gold {
		--option-swatch: var(--palette-gold);
	}

	.option.palette-olive {
		--option-swatch: var(--palette-olive);
	}

	.option.palette-emerald {
		--option-swatch: var(--palette-emerald);
	}

	.option.palette-celadon {
		--option-swatch: var(--palette-celadon);
	}

	.option.palette-cobalt {
		--option-swatch: var(--palette-cobalt);
	}

	.option.palette-indigo {
		--option-swatch: var(--palette-indigo);
	}

	.option.palette-plum {
		--option-swatch: var(--palette-plum);
	}

	.option.palette-crimson {
		--option-swatch: var(--palette-crimson);
	}

	.option.palette-slate {
		--option-swatch: var(--palette-slate);
	}

	.options-empty {
		margin: 0;
		padding: var(--space-xs) var(--space-sm);
		color: var(--text-muted);
	}

	.options-empty:empty {
		display: none;
	}

	@media (prefers-reduced-motion: reduce) {
		.option {
			transition: none;
		}

		.tag-input-container {
			transition: none;
		}
	}
</style>
