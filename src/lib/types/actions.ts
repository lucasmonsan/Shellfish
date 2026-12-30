import type { Snippet } from 'svelte';
import type { HTMLButtonAttributes } from 'svelte/elements';
import type { Variant, Size } from './tokens.js';

/** Button visual variant, including ghost-danger and plain (borderless/no-background) actions. */
export type ButtonVariant = Variant | 'ghost-danger' | 'plain';

/** Button size preset, including compact 'xs' aligned to WCAG 2.2 SC 2.5.8 (>= 24x24px). */
export type ButtonSize = 'xs' | Size;

/** Horizontal content justification inside Button. */
export type ButtonJustify = 'start' | 'center' | 'end' | 'between';

/** Props for the semantic Button primitive. */
export interface ButtonProps extends HTMLButtonAttributes {
	/**
	 * Button visual variant.
	 * Default: 'primary'
	 */
	variant?: ButtonVariant;

	/**
	 * Button size preset.
	 * Default: 'md'
	 */
	size?: ButtonSize;

	/**
	 * Full width button (100%).
	 * Default: false
	 */
	block?: boolean;

	/**
	 * Horizontal content alignment inside the button.
	 * Default: 'center'
	 */
	justify?: ButtonJustify;

	/**
	 * Square aspect ratio 1:1 for single icon button.
	 * Default: false
	 */
	square?: boolean;

	/**
	 * Narrow horizontal profile (width: calc(var(--base) * 1.5), padding: 0) aligned with DragHandle.
	 * Default: false
	 */
	compact?: boolean;

	/**
	 * Explicit loading state.
	 * Default: false
	 */
	loading?: boolean;

	/**
	 * Minimum loading duration in ms to ensure clean animation completion.
	 * Default: 1200 (1 full spinCube cycle)
	 */
	minLoadingDuration?: number;

	/**
	 * Disabled state.
	 * Default: false
	 */
	disabled?: boolean;

	/**
	 * Button type attribute.
	 * Default: 'button'
	 */
	type?: 'button' | 'submit' | 'reset';

	/**
	 * Click event handler (supports async promises with auto-loading).
	 */
	onclick?: (event: MouseEvent) => unknown;

	/**
	 * Optional text label fallback when children snippet is omitted.
	 */
	label?: string;

	/**
	 * Main button content snippet.
	 */
	children?: Snippet;

	/**
	 * Accessible label for screen readers.
	 */
	ariaLabel?: string;

	/**
	 * Additional CSS class names.
	 */
	class?: string;
}

/** Props for the accessible square IconButton primitive. */
export interface IconButtonProps extends HTMLButtonAttributes {
	/**
	 * Mandatory accessible label for screen readers.
	 */
	label: string;

	/**
	 * Hover tooltip. Defaults to label.
	 */
	title?: string;

	/**
	 * Button visual variant.
	 * Default: 'secondary'
	 */
	variant?: ButtonVariant;

	/**
	 * Button size preset ('xs', 'sm', 'md', 'lg').
	 * Default: 'md'
	 */
	size?: ButtonSize;

	/**
	 * Narrow horizontal profile (width: calc(var(--base) * 1.5), padding: 0) aligned with DragHandle.
	 * Default: false
	 */
	compact?: boolean;

	/**
	 * Toggle state (sets aria-pressed and switches to primary highlight).
	 * Default: false
	 */
	selected?: boolean;

	/**
	 * Optional numeric notification counter badge. Zero and negatives are hidden.
	 * Default: 0
	 */
	count?: number;

	/**
	 * Loading state.
	 * Default: false
	 */
	loading?: boolean;

	/**
	 * Disabled state.
	 * Default: false
	 */
	disabled?: boolean;

	/**
	 * Button type attribute.
	 * Default: 'button'
	 */
	type?: 'button' | 'submit' | 'reset';

	/**
	 * Click event handler.
	 */
	onclick?: (event: MouseEvent) => unknown;

	/**
	 * Icon snippet content.
	 */
	children?: Snippet;

	/**
	 * Additional CSS classes.
	 */
	class?: string;
}

/** Props for the accessible narrow DragHandle primitive. */
export interface DragHandleProps extends Omit<
	IconButtonProps,
	'label' | 'children' | 'selected' | 'count' | 'loading'
> {
	/** Accessible label fallback for screen readers (defaults to i18n 'dnd.drag_handle'). */
	label?: string;

	/** Explicit accessible label for screen readers. */
	ariaLabel?: string;

	/** Button visual variant ('ghost', 'plain', etc.). Default: 'ghost'. */
	variant?: ButtonVariant;

	/** Control height preset ('sm', 'md', 'lg'). Default: 'sm'. */
	size?: Size;

	/** Narrow horizontal profile aligned with IconButton compact. Default: true. */
	compact?: boolean;

	/** Disabled state. Default: false. */
	disabled?: boolean;

	/** Additional CSS classes. */
	class?: string;
}
