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
				<span class="label-text" title={label}>{label}</span>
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

	<div class="control-area">
		{#if control}
			{@render control({ id: forId, describedby, invalid, required, disabled })}
		{:else if children}
			{@render children()}
		{/if}
	</div>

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
		--field-plate-overlap: var(--space-none);
		--field-plate-pull: var(--space-none);
		/* Altura da placa: nunca menor que a linha do rótulo somada às bordas */
		--field-plate-height: max(
			var(--base),
			calc(var(--text-xxs) * var(--leading-tight) + 2 * var(--border-width))
		);
		min-width: 0;
		display: flex;
		flex-direction: column;
		gap: var(--space-xs);
		width: 100%;
		box-sizing: border-box;
	}

	/* Controles com moldura própria: a placa assenta sobre a linha superior */
	.form-field:has(
		> .control-area
			> :global(
				:is(
					.input-container:not(.unstyled),
					.select-root,
					.textarea-container,
					.tag-input-container,
					.datepicker-container,
					.timepicker-container,
					.file-upload-root
				)
			)
	) {
		--field-plate-overlap: calc(var(--base) * 0.49);
		--field-plate-pull: calc(var(--space-xs) + var(--field-plate-overlap));
	}

	.label-row {
		position: relative;
		z-index: var(--layer-content);
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: var(--space-xs);
		min-width: 0;
		margin-bottom: calc(var(--field-plate-pull) * -1);
		pointer-events: none;
	}

	.label-group {
		display: inline-flex;
		align-items: center;
		gap: var(--space-xxs);
		min-width: 0;
		min-height: var(--field-plate-height);
		box-sizing: border-box;
		margin-inline-start: var(--space-sm);
		padding-inline: var(--space-xs);
		background-color: var(--bg-elevated);
		border: var(--border-width) solid var(--border-color);
		border-radius: var(--radius-xs);
		pointer-events: auto;
	}

	.invalid .label-group {
		border-color: var(--color-danger);
	}

	.form-field:not(.invalid):has(> .control-area :global(:focus-visible)) .label-group {
		border-color: var(--color-primary);
	}

	label {
		display: inline-flex;
		align-items: center;
		min-width: 0;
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

	.label-text {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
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
		margin-bottom: var(--field-plate-overlap);
		flex-shrink: 0;
		pointer-events: auto;
		display: inline-flex;
		align-items: center;
		font-size: var(--text-xs);
		color: var(--text-secondary);
	}

	.control-area {
		/* Textarea e Tags afastam o conteúdo do topo para a placa não o cobrir */
		--field-plate-inset: var(--field-plate-overlap);
		width: 100%;
		display: flex;
		flex-direction: column;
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

	.disabled label {
		opacity: 0.5;
		cursor: not-allowed;
	}

	@media (prefers-reduced-motion: reduce) {
		.tooltip-trigger {
			transition: none;
		}
	}
</style>
