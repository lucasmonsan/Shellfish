<script lang="ts">
	import type { FormFieldProps } from '$lib/types/forms.js';
	import { getI18n } from '$lib/utils/i18n.svelte.js';
	import Tooltip from '../overlay/Tooltip.svelte';
	import CircleHelp from '../icons/CircleHelp.svelte';

	let {
		label,
		forId,
		helper,
		error,
		required = false,
		disabled = false,
		helperId,
		errorId,
		tooltip,
		tooltipPlacement = 'top',
		extra,
		children,
		control,
		class: className = '',
		...restProps
	}: FormFieldProps = $props();

	const i18n = getI18n();

	let resolvedHelperId = $derived(helper ? (helperId ?? `${forId}-helper`) : undefined);
	let resolvedErrorId = $derived(error ? (errorId ?? `${forId}-error`) : undefined);
	let describedby = $derived(
		[resolvedHelperId, resolvedErrorId].filter(Boolean).join(' ') || undefined
	);
	let invalid = $derived(Boolean(error));
	let trimmedTooltip = $derived(tooltip?.trim() ?? '');
	let hasTooltip = $derived(trimmedTooltip.length > 0);
</script>

<div class="form-field {className}" class:disabled class:invalid {...restProps}>
	<div class="label-row">
		<div class="label-group">
			<label for={forId}>
				<span class="label-text">{label}</span>
				{#if required}
					<span class="required-indicator" aria-hidden="true">*</span>
				{/if}
			</label>

			{#if hasTooltip}
				<Tooltip text={trimmedTooltip} placement={tooltipPlacement}>
					{#snippet trigger(describedBy, toggle, isOpen)}
						<button
							type="button"
							class="tooltip-trigger"
							aria-label={i18n.t('forms.field_help', { label })}
							aria-describedby={describedBy}
							aria-expanded={isOpen}
							onclick={toggle}
						>
							<CircleHelp size={14} />
						</button>
					{/snippet}
				</Tooltip>
			{/if}
		</div>

		{#if extra}
			<div class="label-extra">
				{@render extra()}
			</div>
		{/if}
	</div>

	{#if control || children}
		<div class="control-area">
			{#if control}
				{@render control({ id: forId, describedby, invalid, required, disabled })}
			{:else if children}
				{@render children()}
			{/if}
		</div>
	{/if}

	{#if error}
		<p id={resolvedErrorId} class="field-message error-message" role="alert">
			{error}
		</p>
	{:else if helper}
		<p id={resolvedHelperId} class="field-message helper-message">
			{helper}
		</p>
	{/if}
</div>

<style>
	.form-field {
		min-width: 0;
		display: flex;
		flex-direction: column;
		gap: var(--space-xxs);
		width: 100%;
		box-sizing: border-box;
	}

	.label-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-xs);
		min-width: 0;
	}

	.label-group {
		display: inline-flex;
		align-items: center;
		gap: var(--space-xxs);
		min-width: 0;
	}

	label {
		display: block;
		min-width: 0;
		overflow-wrap: anywhere;
		font-family: var(--font-sans);
		font-size: var(--text-xxs);
		font-weight: 700;
		color: var(--text-secondary);
		text-transform: uppercase;
		letter-spacing: 0.05em;
		line-height: var(--leading-tight);
		cursor: pointer;
		user-select: none;
	}

	.tooltip-trigger {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: calc(var(--base) * 1.75);
		height: calc(var(--base) * 1.75);
		min-width: calc(var(--base) * 1.75);
		min-height: calc(var(--base) * 1.75);
		padding: 0;
		margin-block: calc(var(--space-sm) * -1);
		background: transparent;
		border: 0;
		border-radius: var(--radius-xs);
		color: var(--text-secondary);
		cursor: pointer;
		flex-shrink: 0;
		transition: color var(--transition-fast);
	}

	.tooltip-trigger:hover {
		color: var(--color-primary);
	}

	.tooltip-trigger:focus-visible {
		color: var(--color-primary);
		outline: var(--border-width) solid var(--color-primary);
		outline-offset: var(--border-width);
	}

	.required-indicator {
		color: var(--color-danger);
		margin-left: var(--space-xxs);
		font-weight: 700;
	}

	.label-extra {
		margin-left: auto;
		display: inline-flex;
		align-items: center;
		font-size: var(--text-xs);
		color: var(--text-secondary);
	}

	.control-area {
		width: 100%;
		display: flex;
		flex-direction: column;
	}

	.field-message {
		margin: var(--space-xxs) 0 0;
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

	.disabled label {
		opacity: 0.5;
		cursor: not-allowed;
	}

	/* A escala fluida encolhe no celular: um degrau acima mantém o rótulo legível */
	@media (max-width: 767px) {
		label {
			font-size: var(--text-xs);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.tooltip-trigger {
			transition: none;
		}
	}
</style>
