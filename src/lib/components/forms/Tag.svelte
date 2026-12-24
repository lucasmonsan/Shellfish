<script lang="ts">
	import type { TagProps } from '$lib/types/forms.js';
	import X from '$lib/components/icons/X.svelte';
	import { getI18n } from '$lib/utils/i18n.svelte.js';

	let {
		variant = 'secondary',
		palette,
		size = 'md',
		selected,
		removable = false,
		disabled = false,
		avatar = false,
		block = false,
		removeLabel,
		label,
		onremove,
		onclick,
		children,
		class: className = '',
		...restProps
	}: TagProps = $props();

	const i18n = getI18n();
	let resolvedRemoveLabel = $derived(removeLabel ?? i18n.t('forms.tag_remove'));

	// Se tem botão de remoção interno, o container NÃO pode ser role="button" (W3C HTML-AAM nested-interactive)
	const isButton = $derived(!removable && (Boolean(onclick) || selected !== undefined));

	function handleKeyDown(event: KeyboardEvent) {
		if (disabled) return;

		if ((event.key === 'Backspace' || event.key === 'Delete') && removable && onremove) {
			event.preventDefault();
			onremove(event);
		}
	}

	function handleRemoveClick(event: MouseEvent) {
		event.stopPropagation();
		if (!disabled && onremove) {
			onremove(event);
		}
	}
</script>

{#snippet tagContent()}
	<span class="label-content">
		{#if children}
			{@render children()}
		{:else if label}
			{label}
		{/if}
	</span>

	{#if removable}
		<button
			type="button"
			class="remove-button"
			aria-label={resolvedRemoveLabel}
			{disabled}
			tabindex={disabled ? -1 : 0}
			onclick={handleRemoveClick}
		>
			<X size={size === 'sm' ? 10 : size === 'lg' ? 14 : 12} />
		</button>
	{/if}
{/snippet}

{#if isButton}
	<button
		type="button"
		{disabled}
		aria-pressed={selected !== undefined ? selected : undefined}
		class="chip-root {variant} {size} {palette ? `palette-${palette}` : ''} {className}"
		class:has-palette={Boolean(palette)}
		class:has-avatar={avatar}
		class:block
		class:selected={selected === true}
		class:disabled
		class:interactive={!disabled}
		{onclick}
		{...restProps}
	>
		{@render tagContent()}
	</button>
{:else}
	<span
		class="chip-root {variant} {size} {palette ? `palette-${palette}` : ''} {className}"
		class:has-palette={Boolean(palette)}
		class:has-avatar={avatar}
		class:block
		class:selected={selected === true}
		class:removable
		class:disabled
		onkeydown={handleKeyDown}
		{...restProps}
	>
		{@render tagContent()}
	</span>
{/if}

<style>
	.chip-root {
		display: inline-flex;
		align-items: center;
		position: relative;
		box-sizing: border-box;
		margin: 0;
		border-radius: var(--radius-xs);
		border: var(--border-width) solid var(--border-color);
		font-family: var(--font-mono);
		font-weight: 500;
		line-height: var(--leading-none);
		white-space: nowrap;
		user-select: none;
		vertical-align: middle;
		transition:
			background-color var(--transition-fast),
			border-color var(--transition-fast),
			box-shadow var(--transition-fast),
			color var(--transition-fast);
	}

	.chip-root.interactive {
		cursor: pointer;
	}

	.chip-root.interactive:focus-visible {
		border-color: var(--color-primary);
		outline: none;
	}

	.chip-root.disabled {
		opacity: 0.5;
		cursor: not-allowed;
	}

	.chip-root.block {
		display: flex;
		width: 100%;
		min-width: 0;
		justify-content: space-between;
	}

	.chip-root.block .label-content {
		flex: 1;
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	/* Escala de Tamanhos */
	.sm {
		height: calc(var(--base) * 1.25);
		font-size: var(--text-xs);
		padding: 0 var(--space-xs);
		gap: var(--space-xxs);
	}
	.sm.removable {
		padding-right: 0;
		gap: 0;
	}

	.md {
		height: calc(var(--base) * 1.5);
		font-size: var(--text-xs);
		padding: 0 var(--space-sm);
		gap: var(--space-xxs);
	}
	.md.removable {
		padding-right: 0;
		gap: 0;
	}

	.lg {
		height: calc(var(--base) * 1.875);
		font-size: var(--text-sm);
		padding: 0 var(--space-sm);
		gap: var(--space-xxs);
	}
	.lg.removable {
		padding-right: 0;
		gap: 0;
	}

	/* Avatar Chip */
	.chip-root.has-avatar {
		padding-left: var(--space-xxs);
	}
	.chip-root.has-avatar .label-content {
		height: 100%;
		gap: var(--space-sm);
	}
	.chip-root.has-avatar .label-content :global(.sf-image) {
		max-height: calc(100% - var(--border-width) * 2);
		width: auto;
		aspect-ratio: 1 / 1;
		flex-shrink: 0;
	}

	/* Variantes */
	.primary {
		background-color: var(--color-primary);
		color: var(--color-primary-contrast);
		border-color: var(--color-primary);
	}

	.secondary {
		background-color: var(--bg-secondary);
		color: var(--text-primary);
	}

	.secondary.interactive:hover:not(.disabled) {
		background-color: var(--bg-elevated);
		border-color: var(--border-strong);
	}

	.outline {
		background-color: transparent;
		color: var(--text-primary);
		border-color: var(--border-strong);
	}

	.outline.interactive:hover:not(.disabled) {
		background-color: var(--color-primary-subtle);
		border-color: var(--color-primary);
	}

	.ghost {
		background-color: transparent;
		color: var(--text-secondary);
		border-color: transparent;
	}

	.ghost.interactive:hover:not(.disabled) {
		background-color: var(--bg-secondary);
		color: var(--text-primary);
	}

	.success {
		background-color: var(--color-success-subtle);
		color: var(--color-success);
		border-color: var(--color-success);
	}

	.warning {
		background-color: var(--color-warning-subtle);
		color: var(--color-warning-contrast);
		border-color: var(--color-warning);
	}

	.danger {
		background-color: var(--color-danger-subtle);
		color: var(--color-danger);
		border-color: var(--color-danger);
	}

	/* Estado Selecionado */
	.chip-root.selected {
		background-color: var(--color-primary);
		color: var(--color-primary-contrast);
		border-color: var(--color-primary);
	}

	/* Paleta Mineral Opcional */
	.palette-terracotta {
		--tag-base: var(--palette-terracotta);
		--tag-hover: var(--palette-terracotta-hover);
		--tag-subtle: var(--palette-terracotta-subtle);
		--tag-border: var(--palette-terracotta-border);
		--tag-text: var(--palette-terracotta-text);
		--tag-on-solid: var(--palette-terracotta-on-solid);
	}

	.palette-amber {
		--tag-base: var(--palette-amber);
		--tag-hover: var(--palette-amber-hover);
		--tag-subtle: var(--palette-amber-subtle);
		--tag-border: var(--palette-amber-border);
		--tag-text: var(--palette-amber-text);
		--tag-on-solid: var(--palette-amber-on-solid);
	}

	.palette-gold {
		--tag-base: var(--palette-gold);
		--tag-hover: var(--palette-gold-hover);
		--tag-subtle: var(--palette-gold-subtle);
		--tag-border: var(--palette-gold-border);
		--tag-text: var(--palette-gold-text);
		--tag-on-solid: var(--palette-gold-on-solid);
	}

	.palette-olive {
		--tag-base: var(--palette-olive);
		--tag-hover: var(--palette-olive-hover);
		--tag-subtle: var(--palette-olive-subtle);
		--tag-border: var(--palette-olive-border);
		--tag-text: var(--palette-olive-text);
		--tag-on-solid: var(--palette-olive-on-solid);
	}

	.palette-emerald {
		--tag-base: var(--palette-emerald);
		--tag-hover: var(--palette-emerald-hover);
		--tag-subtle: var(--palette-emerald-subtle);
		--tag-border: var(--palette-emerald-border);
		--tag-text: var(--palette-emerald-text);
		--tag-on-solid: var(--palette-emerald-on-solid);
	}

	.palette-celadon {
		--tag-base: var(--palette-celadon);
		--tag-hover: var(--palette-celadon-hover);
		--tag-subtle: var(--palette-celadon-subtle);
		--tag-border: var(--palette-celadon-border);
		--tag-text: var(--palette-celadon-text);
		--tag-on-solid: var(--palette-celadon-on-solid);
	}

	.palette-cobalt {
		--tag-base: var(--palette-cobalt);
		--tag-hover: var(--palette-cobalt-hover);
		--tag-subtle: var(--palette-cobalt-subtle);
		--tag-border: var(--palette-cobalt-border);
		--tag-text: var(--palette-cobalt-text);
		--tag-on-solid: var(--palette-cobalt-on-solid);
	}

	.palette-indigo {
		--tag-base: var(--palette-indigo);
		--tag-hover: var(--palette-indigo-hover);
		--tag-subtle: var(--palette-indigo-subtle);
		--tag-border: var(--palette-indigo-border);
		--tag-text: var(--palette-indigo-text);
		--tag-on-solid: var(--palette-indigo-on-solid);
	}

	.palette-plum {
		--tag-base: var(--palette-plum);
		--tag-hover: var(--palette-plum-hover);
		--tag-subtle: var(--palette-plum-subtle);
		--tag-border: var(--palette-plum-border);
		--tag-text: var(--palette-plum-text);
		--tag-on-solid: var(--palette-plum-on-solid);
	}

	.palette-crimson {
		--tag-base: var(--palette-crimson);
		--tag-hover: var(--palette-crimson-hover);
		--tag-subtle: var(--palette-crimson-subtle);
		--tag-border: var(--palette-crimson-border);
		--tag-text: var(--palette-crimson-text);
		--tag-on-solid: var(--palette-crimson-on-solid);
	}

	.palette-slate {
		--tag-base: var(--palette-slate);
		--tag-hover: var(--palette-slate-hover);
		--tag-subtle: var(--palette-slate-subtle);
		--tag-border: var(--palette-slate-border);
		--tag-text: var(--palette-slate-text);
		--tag-on-solid: var(--palette-slate-on-solid);
	}

	.chip-root.has-palette {
		background-color: var(--tag-subtle);
		color: var(--tag-text);
		border-color: var(--tag-border);
	}

	.chip-root.has-palette.interactive:hover:not(.disabled) {
		border-color: var(--tag-base);
	}

	.chip-root.has-palette.primary,
	.chip-root.has-palette.selected {
		background-color: var(--tag-base);
		color: var(--tag-on-solid);
		border-color: var(--tag-base);
	}

	.chip-root.has-palette.primary.interactive:hover:not(.disabled),
	.chip-root.has-palette.selected.interactive:hover:not(.disabled) {
		background-color: var(--tag-hover);
		border-color: var(--tag-hover);
	}

	.label-content {
		display: inline-flex;
		align-items: center;
		gap: inherit;
	}

	/* Botão de Remoção */
	.remove-button {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: calc(var(--base) * 1.5);
		height: calc(var(--base) * 1.5);
		min-width: calc(var(--base) * 1.5);
		min-height: calc(var(--base) * 1.5);
		padding: 0;
		margin: 0;
		border: none;
		background: transparent;
		color: inherit;
		cursor: pointer;
		border-radius: var(--radius-xs);
		opacity: 0.7;
		transition:
			opacity var(--transition-fast),
			transform var(--transition-fast);
	}

	.remove-button:hover:not(:disabled) {
		opacity: 1;
		transform: scale(1.15);
	}

	.remove-button:focus-visible {
		outline: var(--border-width) solid currentColor;
		opacity: 1;
	}

	@media (prefers-reduced-motion: reduce) {
		.chip-root,
		.remove-button {
			transition: none;
		}
	}
</style>
