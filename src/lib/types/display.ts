import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type {
	Variant,
	PaletteColorId,
	Size,
	Space,
	SpacePadding,
	Radius,
	Shadow,
	TextSize,
	TextWeight,
	TextColor,
	TextLeading,
	TextFont,
	TextAlign,
	TextTransform
} from './tokens.js';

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
	/** Optional elevation shadow token override ('none' | 'sm' | 'md' | 'lg' | 'border'). */
	shadow?: Shadow;
	/** Optional mineral palette color for subtle surface and border highlight. */
	palette?: PaletteColorId;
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
	/** Optional mineral palette color (subtle/text/border by default; solid when variant='primary'). */
	palette?: PaletteColorId;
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

/** Preloading hint for the Video display primitive. */
export type VideoPreload = 'none' | 'metadata' | 'auto';

/** Props for the atomic Video display primitive. */
export interface VideoProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onerror'> {
	/** Primary video source URL (e.g. MP4). */
	src?: string | null;
	/** Optional WebM video source URL prioritized before primary src. */
	webmSrc?: string | null;
	/** Optional poster image URL shown before playback starts. */
	poster?: string;
	/** Object-fit behavior. Default: 'cover'. */
	fit?: ImageFit;
	/** Aspect ratio preset or CSS aspect-ratio string. Default: '16/9'. */
	aspectRatio?: ImageAspectRatio;
	/** Corner radius token. Default: 'xs'. */
	radius?: Radius;
	/** Whether to display a border matching Shellfish border tokens. Default: false. */
	bordered?: boolean;
	/** Whether playback starts automatically (disabled under prefers-reduced-motion: reduce). Default: false. */
	autoplay?: boolean;
	/** Whether playback loops continuously. Default: false. */
	loop?: boolean;
	/** Whether audio starts muted. Default: true. */
	muted?: boolean;
	/** Inline playback attribute required for iOS Safari. Default: true. */
	playsinline?: boolean;
	/** Whether native browser controls are displayed. Default: false. */
	controls?: boolean;
	/** Browser preloading strategy ('none' | 'metadata' | 'auto'). Default: 'metadata'. */
	preload?: VideoPreload;
	/** Fallback text or snippet rendered when source is absent or fails to load. */
	fallback?: string | Snippet;
	/** Accessible label for the video element or fallback container. */
	ariaLabel?: string;
	/** Additional CSS classes. */
	class?: string;
	/** Additional inline styles. */
	style?: string;
	/** Callback invoked when video frame data is loaded. */
	onloadeddata?: (event: Event) => void;
	/** Callback invoked when video fails to load. */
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

/** Semantic inline/block tags supported by the Text primitive. */
export type TextTag =
	'span' | 'p' | 'strong' | 'em' | 'small' | 'code' | 'label' | 'output' | 'div';

/** Props for the semantic Text typography primitive. */
export interface TextProps extends HTMLAttributes<HTMLElement> {
	/** Optional text content shorthand when children is omitted. */
	text?: string;
	/** Rich inline content snippet. */
	children?: Snippet;
	/** Underlying semantic HTML tag. Default: 'span'. */
	as?: TextTag;
	/** Fluid font-size token. Default: 'inherit'. */
	size?: TextSize;
	/** Font weight token. Defaults to 'semibold' when as='strong', otherwise 'inherit'. */
	weight?: TextWeight;
	/** Semantic text color token. Default: 'inherit'. */
	color?: TextColor;
	/** Font family token. Defaults to 'mono' when as='code', otherwise 'inherit'. */
	font?: TextFont;
	/** Line-height token. Default: 'inherit'. */
	leading?: TextLeading;
	/** Text alignment. Default: 'inherit'. */
	align?: TextAlign;
	/** Text case transformation ('uppercase' adds suite tracking). Default: 'none'. */
	transform?: TextTransform;
	/** Single-line ellipsis truncation. Default: false. */
	truncate?: boolean;
	/** Enables tabular-nums for aligned numeric figures. Default: false. */
	tabular?: boolean;
	/** Associated control id when rendered as <label> or <output>. */
	for?: string;
	/** Additional CSS classes. */
	class?: string;
	/** Additional inline styles. */
	style?: string;
}

/** Semantic heading levels (<h1> through <h6>). */
export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

/** Props for the semantic Heading (h1–h6) typography primitive. */
export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
	/** Optional heading text shorthand when children is omitted. */
	text?: string;
	/** Heading content snippet. */
	children?: Snippet;
	/** Semantic heading level (1–6). Default: 2 (<h2>). */
	level?: HeadingLevel;
	/** Fluid font-size override. Defaults automatically per level (1='2xl', 2='lg', 3='md', 4='sm', 5/6='xs'). */
	size?: TextSize;
	/** Font weight token. Default: 'bold'. */
	weight?: TextWeight;
	/** Semantic text color token. Default: 'primary'. */
	color?: TextColor;
	/** Font family token. Default: 'sans'. */
	font?: TextFont;
	/** Line-height token. Default: 'tight'. */
	leading?: TextLeading;
	/** Text alignment. Default: 'inherit'. */
	align?: TextAlign;
	/** Single-line ellipsis truncation. Default: false. */
	truncate?: boolean;
	/** Additional CSS classes. */
	class?: string;
	/** Additional inline styles. */
	style?: string;
}

/** Props for the accessible collapsible Disclosure primitive. */
export interface DisclosureProps extends Omit<HTMLAttributes<HTMLDivElement>, 'ontoggle'> {
	/** Optional plain-text trigger title when summary snippet is omitted. */
	title?: string;
	/** Optional custom trigger content snippet. */
	summary?: Snippet;
	/** Optional compact badge text rendered beside the title. */
	badge?: string;
	/** Two-way bindable expanded state. Default: false. */
	open?: boolean;
	/** Disables toggling. Default: false. */
	disabled?: boolean;
	/** Renders the subtle bottom divider border under the disclosure. Default: true. */
	divider?: boolean;
	/** Collapsible content snippet. */
	children?: Snippet;
	/** Callback invoked whenever the expanded state toggles. */
	ontoggle?: (open: boolean) => void;
	/** Additional CSS classes. */
	class?: string;
}
