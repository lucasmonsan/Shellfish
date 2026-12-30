<script lang="ts">
	import type { InputProps } from '$lib/types/forms.js';
	import ChevronDown from '$lib/components/icons/ChevronDown.svelte';
	import ChevronUp from '$lib/components/icons/ChevronUp.svelte';
	import { getI18n } from '$lib/utils/i18n.svelte.js';

	let {
		value = $bindable(),
		size = 'md',
		variant = 'default',
		invalid = false,
		type = 'text',
		block = true,
		disabled = false,
		readonly = false,
		id,
		before,
		after,
		class: className = '',
		style = '',
		...restProps
	}: InputProps = $props();

	const i18n = getI18n();
	let inputEl = $state<HTMLInputElement>();

	let isNumber = $derived(type === 'number');
	let numericValue = $derived(
		value === undefined || value === null || value === '' ? null : Number(value)
	);
	let atMin = $derived(isBeyond(restProps.min, -1));
	let atMax = $derived(isBeyond(restProps.max, 1));
	let iconSize = $derived(size === 'sm' ? 10 : size === 'lg' ? 14 : 12);

	/** Verdadeiro quando o valor já alcançou o limite naquela direção. */
	function isBeyond(limit: unknown, direction: 1 | -1): boolean {
		if (numericValue === null || limit === undefined || limit === null || limit === '') {
			return false;
		}
		return (numericValue - Number(limit)) * direction >= 0;
	}

	function countDecimals(n: number): number {
		return String(n).split('.')[1]?.length ?? 0;
	}

	function stepBy(direction: 1 | -1) {
		const el = inputEl;
		if (!el || el.disabled || el.readOnly) return;
		const previous = el.value;

		if (el.step === 'any') {
			// stepUp/stepDown lançam erro com step="any": passo unitário, preservando decimais
			const current = Number.isNaN(el.valueAsNumber) ? 0 : el.valueAsNumber;
			let next = Number((current + direction).toFixed(countDecimals(current)));
			if (el.min !== '') next = Math.max(next, Number(el.min));
			if (el.max !== '') next = Math.min(next, Number(el.max));
			el.value = String(next);
		} else if (direction === 1) {
			el.stepUp();
		} else {
			el.stepDown();
		}

		if (el.value === previous) return;
		el.dispatchEvent(new Event('input', { bubbles: true }));
		el.dispatchEvent(new Event('change', { bubbles: true }));
	}

	export function focus() {
		inputEl?.focus();
	}

	export function select() {
		inputEl?.select();
	}

	function handleContainerPointerDown(event: PointerEvent) {
		// Se o clique foi no próprio container ou adornamento decorativo, foca o input
		if (event.target !== inputEl && !disabled) {
			const targetEl = event.target as HTMLElement | null;
			if (!targetEl?.closest('button, [href], input, select, textarea, [tabindex]')) {
				event.preventDefault();
				inputEl?.focus();
			}
		}
	}
</script>

<div
	role="none"
	class="input-container {size} {variant} {className}"
	class:block
	class:invalid
	class:disabled
	class:readonly
	{style}
	onpointerdown={handleContainerPointerDown}
>
	{#if before}
		<span class="adornment before">
			{@render before()}
		</span>
	{/if}

	<input
		bind:this={inputEl}
		bind:value
		{type}
		{id}
		{disabled}
		{readonly}
		aria-invalid={invalid ? 'true' : undefined}
		{...restProps}
	/>

	{#if after}
		<span class="adornment after">
			{@render after()}
		</span>
	{/if}

	{#if isNumber}
		<!-- Fora da ordem de Tab: no teclado, as setas nativas do campo já fazem o mesmo -->
		<span class="stepper">
			<button
				type="button"
				class="step"
				tabindex="-1"
				aria-label={i18n.t('forms.number_increment')}
				disabled={disabled || readonly || atMax}
				onmousedown={(event) => event.preventDefault()}
				onclick={() => stepBy(1)}
			>
				<ChevronUp size={iconSize} />
			</button>
			<button
				type="button"
				class="step"
				tabindex="-1"
				aria-label={i18n.t('forms.number_decrement')}
				disabled={disabled || readonly || atMin}
				onmousedown={(event) => event.preventDefault()}
				onclick={() => stepBy(-1)}
			>
				<ChevronDown size={iconSize} />
			</button>
		</span>
	{/if}
</div>

<style>
	.input-container {
		display: inline-flex;
		align-items: center;
		position: relative;
		box-sizing: border-box;
		height: var(--control-height);
		min-height: var(--control-height);
		border-radius: var(--radius-xs);
		border: var(--border-width) solid var(--border-color);
		background-color: var(--bg-input);
		color: var(--text-primary);
		font-family: var(--font-sans);
		font-size: var(--text-sm);
		line-height: var(--leading-none);
		padding: 0 var(--control-padding-md);
		gap: var(--space-xs);
		vertical-align: middle;
		transition:
			border-color var(--transition-fast),
			background-color var(--transition-fast),
			box-shadow var(--transition-fast);
	}

	.input-container.block {
		width: 100%;
		display: flex;
	}

	/* Escala de Tamanhos */
	.input-container.sm {
		height: var(--control-height-sm);
		min-height: var(--control-height-sm);
		font-size: var(--text-xs);
		padding: 0 var(--control-padding-sm);
		gap: var(--space-xs);
	}

	.input-container.md {
		height: var(--control-height);
		min-height: var(--control-height);
		font-size: var(--text-sm);
		padding: 0 var(--control-padding-md);
		gap: var(--space-xs);
	}

	.input-container.lg {
		height: var(--control-height-lg);
		min-height: var(--control-height-lg);
		font-size: var(--text-md);
		padding: 0 var(--control-padding-lg);
		gap: var(--space-sm);
	}

	/* Interações */
	.input-container:hover:not(.disabled):not(:focus-within) {
		border-color: var(--border-strong);
	}

	/* Estados de Foco */
	.input-container:focus-within:not(.disabled) {
		border-color: var(--color-primary);
		outline: none;
	}

	/* Estado Inválido */
	.input-container.invalid {
		border-color: var(--color-danger);
	}

	.input-container.invalid:focus-within:not(.disabled) {
		border-color: var(--color-danger);
		outline: none;
	}

	/* Estados Desabilitado e Somente Leitura */
	.input-container.disabled {
		opacity: 0.5;
		cursor: not-allowed;
		background-color: var(--bg-secondary);
	}

	.input-container.readonly {
		background-color: var(--bg-secondary);
	}

	/* Variante Unstyled */
	.input-container.unstyled {
		min-height: auto;
		border: none;
		background: transparent;
		padding: 0;
		outline: none;
	}

	.input-container.unstyled:focus-within {
		outline: none;
		box-shadow: none;
	}

	/* Input Nativo */
	input {
		flex: 1;
		width: 100%;
		min-width: 0;
		height: 100%;
		border: none;
		background: transparent;
		color: inherit;
		font-family: inherit;
		font-size: inherit;
		font-weight: 500;
		line-height: inherit;
		padding: 0;
		margin: 0;
		outline: none;
		box-sizing: border-box;
	}

	input::placeholder {
		color: var(--text-muted);
		opacity: 1;
	}

	input:disabled {
		cursor: not-allowed;
	}

	/* Campo numérico: botões próprios no lugar das setas nativas */
	input[type='number'] {
		appearance: textfield;
	}

	input[type='number']::-webkit-inner-spin-button,
	input[type='number']::-webkit-outer-spin-button {
		appearance: none;
		margin: 0;
	}

	/* Coluna na altura toda do campo, encostada na borda direita */
	.stepper {
		display: flex;
		flex-direction: column;
		flex-shrink: 0;
		align-self: stretch;
		width: calc(var(--base) * 1.25);
		margin-inline-end: calc(var(--control-padding-md) * -1);
		border-inline-start: var(--border-width) solid var(--border-color);
	}

	.sm .stepper {
		margin-inline-end: calc(var(--control-padding-sm) * -1);
	}

	.lg .stepper {
		margin-inline-end: calc(var(--control-padding-lg) * -1);
	}

	.unstyled .stepper {
		margin-inline-end: 0;
	}

	.step {
		flex: 1;
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 0;
		width: 100%;
		padding: 0;
		border: none;
		border-radius: var(--radius-none);
		background: transparent;
		color: var(--text-secondary);
		cursor: pointer;
		touch-action: manipulation;
		transition:
			background-color var(--transition-fast),
			color var(--transition-fast);
	}

	.step:hover:not(:disabled) {
		background-color: var(--bg-hover);
		color: var(--text-primary);
	}

	.step:disabled {
		opacity: 0.5;
		cursor: not-allowed;
	}

	/* Adornos */
	.adornment {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		color: var(--text-secondary);
	}

	.adornment :global(svg) {
		flex-shrink: 0;
	}

	@media (prefers-reduced-motion: reduce) {
		.input-container,
		.step {
			transition: none;
		}
	}
</style>
