<script lang="ts">
	import type { SliderProps } from '$lib/types/forms.js';

	let {
		value = $bindable(0),
		min = 0,
		max = 100,
		step = 1,
		disabled = false,
		label,
		helper,
		error,
		invalid = false,
		variant = 'default',
		size = 'md',
		trackPadding,
		showValue = false,
		formatValue,
		block = true,
		id,
		'aria-describedby': externalDescribedBy,
		class: className = '',
		style = '',
		...restProps
	}: SliderProps = $props();

	const fallbackId = $props.id();
	let inputEl = $state<HTMLInputElement>();

	const sliderId = $derived(id ?? `slider-${fallbackId}`);
	const helperId = $derived(helper && !error ? `${sliderId}-helper` : undefined);
	const errorId = $derived(error ? `${sliderId}-error` : undefined);
	const isInvalid = $derived(invalid || Boolean(error));
	const describedBy = $derived(
		[externalDescribedBy, helperId, errorId].filter(Boolean).join(' ') || undefined
	);

	const clampedValue = $derived(Math.min(max, Math.max(min, Number.isFinite(value) ? value : min)));
	const ratio = $derived(
		max > min ? Math.min(1, Math.max(0, (clampedValue - min) / (max - min))) : 0
	);
	const formattedValue = $derived(formatValue ? formatValue(clampedValue) : String(clampedValue));
	const resolvedPadding = $derived.by(() => {
		if (trackPadding === undefined) return undefined;
		if (Array.isArray(trackPadding)) {
			return { top: trackPadding[0], bottom: trackPadding[1] };
		}
		return { top: trackPadding, bottom: trackPadding };
	});

	export function focus() {
		inputEl?.focus();
	}
</script>

<div
	class="slider-root {size} {variant} {className}"
	class:block
	class:disabled
	class:invalid={isInvalid}
	{style}
>
	{#if label || showValue}
		<div class="label-row">
			{#if label}
				<label for={sliderId}>{label}</label>
			{/if}
			{#if showValue}
				<output class="value-display" for={sliderId}>{formattedValue}</output>
			{/if}
		</div>
	{/if}

	<div
		class="slider-control {size}"
		class:disabled
		class:custom-padding={resolvedPadding !== undefined}
		style="--slider-ratio: {ratio};{resolvedPadding
			? ` --slider-pt: var(--space-${resolvedPadding.top}); --slider-pb: var(--space-${resolvedPadding.bottom});`
			: ''}"
	>
		<span class="track-wrap">
			<span class="track" aria-hidden="true">
				<span class="track-border"></span>
				<span class="fill" class:empty={ratio <= 0} class:full={ratio >= 1}></span>
			</span>
			<span class="thumb" aria-hidden="true"></span>
		</span>
		<input
			bind:this={inputEl}
			id={sliderId}
			type="range"
			bind:value
			{min}
			{max}
			{step}
			{disabled}
			aria-valuemin={min}
			aria-valuemax={max}
			aria-valuenow={clampedValue}
			aria-valuetext={formatValue ? formattedValue : undefined}
			aria-invalid={isInvalid ? 'true' : undefined}
			aria-describedby={describedBy}
			{...restProps}
		/>
	</div>

	{#if error}
		<p id={errorId} class="field-message error-message" role="alert">
			{error}
		</p>
	{:else if helper}
		<p id={helperId} class="field-message helper-message">
			{helper}
		</p>
	{/if}
</div>

<style>
	.slider-root {
		display: inline-flex;
		flex-direction: column;
		gap: var(--space-xs);
		box-sizing: border-box;
		font-family: var(--font-sans);
		color: var(--text-primary);
		min-width: calc(var(--base) * 8);
	}

	.slider-root.block {
		display: flex;
		width: 100%;
	}

	.slider-root.disabled {
		opacity: 0.5;
		cursor: not-allowed;
	}

	.label-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-xs);
		min-width: 0;
	}

	label {
		display: inline-flex;
		align-items: center;
		font-family: var(--font-sans);
		font-size: var(--text-xs);
		font-weight: 700;
		color: var(--text-secondary);
		text-transform: uppercase;
		letter-spacing: 0.05em;
		line-height: var(--leading-none);
		cursor: pointer;
		user-select: none;
	}

	.slider-root.disabled label {
		cursor: not-allowed;
	}

	.value-display {
		margin-left: auto;
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: 600;
		color: var(--text-primary);
		line-height: var(--leading-none);
		font-variant-numeric: tabular-nums;
	}

	.slider-control {
		position: relative;
		display: flex;
		align-items: center;
		width: 100%;
		box-sizing: border-box;
	}

	.slider-control.sm {
		height: var(--control-height-sm);
		min-height: var(--control-height-sm);
		--track-height: calc(var(--base) * 0.375);
		--thumb-size: calc(var(--base) * 0.875);
	}

	.slider-control.md {
		height: var(--control-height);
		min-height: var(--control-height);
		--track-height: calc(var(--base) * 0.5);
		--thumb-size: calc(var(--base) * 1.125);
	}

	.slider-control.lg {
		height: var(--control-height-lg);
		min-height: var(--control-height-lg);
		--track-height: calc(var(--base) * 0.625);
		--thumb-size: calc(var(--base) * 1.375);
	}

	.slider-control.custom-padding {
		height: auto;
		min-height: var(--thumb-size);
		padding-top: var(--slider-pt);
		padding-bottom: var(--slider-pb);
	}

	.track-wrap {
		position: relative;
		display: flex;
		align-items: center;
		width: 100%;
		min-height: var(--thumb-size);
	}

	.track {
		position: relative;
		width: 100%;
		height: var(--track-height);
		box-sizing: border-box;
		background-color: var(--bg-secondary);
		border-radius: var(--radius-xs);
		overflow: hidden;
		transition: background-color var(--transition-fast);
	}

	.track-border {
		position: absolute;
		inset: 0;
		box-sizing: border-box;
		border: var(--border-width) solid var(--border-color);
		border-radius: var(--radius-xs);
		pointer-events: none;
		transition: border-color var(--transition-fast);
	}

	.fill {
		position: absolute;
		top: var(--border-width);
		bottom: var(--border-width);
		left: var(--border-width);
		width: calc((100% - var(--border-width) * 2) * var(--slider-ratio, 0));
		background-color: var(--color-primary);
		transition:
			background-color var(--transition-fast),
			border-color var(--transition-fast);
	}

	.thumb {
		position: absolute;
		top: 50%;
		left: calc((100% - var(--thumb-size)) * var(--slider-ratio, 0) + var(--thumb-size) / 2);
		width: var(--thumb-size);
		height: var(--thumb-size);
		box-sizing: border-box;
		background-color: var(--bg-primary);
		border: var(--border-width) solid var(--color-primary);
		border-radius: var(--radius-xs);
		transform: translate(-50%, -50%);
		pointer-events: none;
		transition:
			border-color var(--transition-fast),
			background-color var(--transition-fast),
			box-shadow var(--transition-fast);
	}

	input[type='range'] {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		margin: 0;
		padding: 0;
		opacity: 0;
		cursor: pointer;
	}

	.slider-control.disabled input[type='range'] {
		cursor: not-allowed;
	}

	.slider-control:hover:not(.disabled) .track-border {
		border-color: var(--border-strong);
	}

	.slider-control:hover:not(.disabled) .thumb {
		border-color: var(--color-primary-hover);
		background-color: var(--bg-elevated);
	}

	.slider-control:has(input:focus-visible):not(.disabled) .track-border {
		border-color: var(--color-outline);
	}

	.slider-control:has(input:focus-visible):not(.disabled) .thumb {
		border-color: var(--color-outline);
		outline: var(--border-width) solid var(--color-outline);
		outline-offset: var(--space-xxs);
	}

	.slider-root.accent .fill {
		top: 0;
		bottom: 0;
		left: 0;
		width: calc(var(--slider-ratio, 0) * 100%);
		box-sizing: border-box;
		border: var(--border-width) solid var(--color-primary);
		border-radius: var(--radius-xs) var(--radius-none) var(--radius-none) var(--radius-xs);
	}

	.slider-root.accent .fill.full {
		border-radius: var(--radius-xs);
	}

	.slider-root.accent .fill.empty {
		border-width: 0;
	}

	.slider-root.invalid .fill {
		background-color: var(--color-danger);
	}

	.slider-root.invalid .thumb {
		border-color: var(--color-danger);
	}

	.slider-root.accent.invalid .fill {
		border-color: var(--color-danger);
	}

	.field-message {
		margin: 0;
		font-family: var(--font-sans);
		font-size: var(--text-xs);
		line-height: var(--leading-tight);
	}

	.helper-message {
		color: var(--text-secondary);
	}

	.error-message {
		color: var(--color-danger-text, var(--color-danger));
		font-weight: 600;
	}

	@media (prefers-reduced-motion: reduce) {
		.track,
		.track-border,
		.fill,
		.thumb {
			transition: none;
		}
	}
</style>
