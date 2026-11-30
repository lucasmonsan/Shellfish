import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { Variant, Size, Space, SpacePadding, Radius } from './tokens.js';

/** Surface variants for the Card primitive. */
export type CardVariant = 'elevated' | 'primary' | 'secondary' | 'outlined';

/** Props for the semantic Card surface primitive. */
export interface CardProps extends HTMLAttributes<HTMLElement> {
	/** Main card content. */
	children?: Snippet;
	/** Surface style. Default: 'elevated'. */
	variant?: CardVariant;
	/** Inner padding token(s) (1 to 4 Space values). Default: 'lg'. */
	padding?: SpacePadding;
	/** Spacing between direct children. Default: 'sm'. */
	gap?: Space;
	/** Cross-axis alignment of children. Default: 'stretch'. */
	align?: 'start' | 'center' | 'end' | 'stretch';
	/** Additional CSS classes. */
	class?: string;
}

/** Props for the square-styled Badge status primitive. */
export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
	/** Badge content snippet. */
	children?: Snippet;
	/** Optional text label fallback when children is omitted. */
	label?: string;
	/** Visual variant. Default: 'secondary'. */
	variant?: Variant;
	/** Badge size preset ('sm' or 'md'). Default: 'md'. */
	size?: Extract<Size, 'sm' | 'md'>;
	/** Renders the badge with a 1:1 square aspect ratio. Default: false. */
	square?: boolean;
	/** Additional CSS classes. */
	class?: string;
}

/** Props for the semantic Divider primitive. */
export interface DividerProps extends HTMLAttributes<HTMLElement> {
	/** Orientation. Default: false (horizontal <hr>). */
	vertical?: boolean;
	/** Margin spacing around the divider. Default: 'none'. */
	spacing?: Space;
	/** Additional CSS classes. */
	class?: string;
}

/** Object fit options for the Image primitive. */
export type ImageFit = 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';

/** Aspect ratio presets or arbitrary CSS aspect ratio string. */
export type ImageAspectRatio = '1/1' | '16/9' | '4/3' | '3/2' | '2/1' | 'auto' | (string & {});

/** Overlay visibility mode for Image. */
export type ImageOverlayVisibility = 'always' | 'hover';

/** Props for the atomic Image display primitive. */
export interface ImageProps extends Omit<HTMLAttributes<HTMLElement>, 'onclick'> {
	/** Image source URL. */
	src?: string | null;
	/** Accessible text description for the inner <img> element. */
	alt?: string;
	/** Explicit accessible action label when rendered as an interactive <button> (separate from img alt). */
	ariaLabel?: string;
	/** Renders the image container as an accessible native <button>. Automatically enabled when onclick is set. Default: false. */
	interactive?: boolean;
	/** Native button type when interactive. Default: 'button'. */
	type?: 'button' | 'submit' | 'reset';
	/** Disabled state when interactive. Default: false. */
	disabled?: boolean;
	/** Click handler; automatically promotes the container to an accessible <button type="button">. */
	onclick?: (event: MouseEvent) => void;
	/** Object-fit behavior. Default: 'cover'. */
	fit?: ImageFit;
	/** Aspect ratio. Default: 'auto'. */
	aspectRatio?: ImageAspectRatio;
	/** Corner radius token. Default: 'xs'. */
	radius?: Radius;
	/** Size preset matching control heights ('sm', 'md', 'lg') or explicit dimension string/number. */
	size?: Size | string | number;
	/** Explicit width (overrides size width). */
	width?: string | number;
	/** Explicit height (overrides size height). */
	height?: string | number;
	/** Fallback text or snippet when image fails or src is empty. */
	fallback?: string | Snippet;
	/** Children snippet rendered as fallback if image fails or src is empty. */
	children?: Snippet;
	/** Optional overlay snippet rendered centered over the image (with readable scrim). */
	overlay?: Snippet;
	/** Controls when the overlay is visible ('always' or 'hover'). Default: 'always'. */
	overlayVisibility?: ImageOverlayVisibility;
	/** Highlights the image in an active state (e.g. currently playing cover). Default: false. */
	active?: boolean;
	/** Native image loading behavior ('lazy' | 'eager'). Default: 'lazy'. */
	loading?: 'lazy' | 'eager';
	/** Image decoding mode ('async' | 'sync' | 'auto'). Default: 'async'. */
	decoding?: 'async' | 'sync' | 'auto';
	/** Whether to display a border matching Shellfish border tokens. Default: false. */
	bordered?: boolean;
	/** Whether the image container background is transparent (ideal for vector SVGs and transparent logos). Default: false. */
	transparent?: boolean;
	/** Additional CSS classes. */
	class?: string;
	/** Additional inline styles. */
	style?: string;
	/** Callback when image loads successfully. */
	onload?: (event: Event) => void;
	/** Callback when image fails to load. */
	onerror?: (event: Event) => void;
}

/** Alignment options for table cells. */
export type TableCellAlign = 'left' | 'center' | 'right' | 'numeric';

/** Props for the semantic Table primitive. */
export interface TableProps extends HTMLAttributes<HTMLTableElement> {
	/** Table content snippet. */
	children?: Snippet;
	/** Whether the table occupies 100% width of its container. Default: true. */
	fullWidth?: boolean;
	/** Whether alternating rows have subtle zebra backgrounds. Default: false. */
	striped?: boolean;
	/** Whether cells have compact padding. Default: false. */
	dense?: boolean;
	/** Whether rows highlight on hover. Default: true. */
	hoverable?: boolean;
	/** Accessible caption for screen readers. */
	caption?: string;
	/** Additional CSS classes. */
	class?: string;
}

/** Props for TableHeader (thead). */
export interface TableHeaderProps extends HTMLAttributes<HTMLTableSectionElement> {
	children?: Snippet;
	class?: string;
}

/** Props for TableBody (tbody). */
export interface TableBodyProps extends HTMLAttributes<HTMLTableSectionElement> {
	children?: Snippet;
	class?: string;
}

/** Props for TableRow (tr). */
export interface TableRowProps extends HTMLAttributes<HTMLTableRowElement> {
	children?: Snippet;
	/** Whether this row is currently selected/highlighted. Default: false. */
	selected?: boolean;
	class?: string;
}

/** Props for TableCell (td or th). */
export interface TableCellProps extends HTMLAttributes<HTMLTableCellElement> {
	children?: Snippet;
	/** Renders as <th> when true, <td> when false. Default: false. */
	asHead?: boolean;
	/** Content alignment. 'numeric' aligns right and uses monospace font. Default: 'left'. */
	align?: TableCellAlign;
	/** Column span. */
	colspan?: number;
	/** Row span. */
	rowspan?: number;
	class?: string;
}

/** Props for TableFooter (tfoot). */
export interface TableFooterProps extends HTMLAttributes<HTMLTableSectionElement> {
	children?: Snippet;
	class?: string;
}

/** Semantic HTML tags supported by Marquee. */
export type MarqueeTag = 'span' | 'strong' | 'p' | 'div';

/** Font size presets supported by Marquee. */
export type MarqueeSize = 'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'inherit';

/** Font weight presets supported by Marquee. */
export type MarqueeWeight = 'normal' | 'medium' | 'semibold' | 'bold' | 'inherit';

/** Semantic text color tokens supported by Marquee. */
export type MarqueeColor = 'primary' | 'secondary' | 'muted' | 'inherit';

/** Line-height tokens supported by Marquee. */
export type MarqueeLeading = 'none' | 'tight' | 'normal' | 'relaxed';

/** Props for the single-line static-ellipsis on-demand Marquee primitive. */
export interface MarqueeProps extends HTMLAttributes<HTMLElement> {
	/** Plain text content (auto-populates native title attribute when truncated if title is omitted). */
	text?: string;
	/** Optional custom inline content snippet. */
	children?: Snippet;
	/** Semantic wrapper tag ('span' | 'strong' | 'p' | 'div'). Default: 'span'. */
	tag?: MarqueeTag;
	/** Font size token. Default: 'inherit'. */
	size?: MarqueeSize;
	/** Font weight preset. Default: 'inherit'. */
	weight?: MarqueeWeight;
	/** Text color token. Default: 'inherit'. */
	color?: MarqueeColor;
	/** Line-height token. Default: 'normal'. */
	leading?: MarqueeLeading;
	/** Expands container to 100% width instead of fit-content. Default: false. */
	block?: boolean;
	/** Scroll speed in pixels per second when overflowing. Default: 40. */
	speed?: number;
	/** Optional native tooltip; defaults to `text` automatically when overflowing. */
	title?: string;
	/** Additional CSS classes. */
	class?: string;
	/** Additional inline styles. */
	style?: string;
}
