import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { Space, SpacePadding } from './tokens.js';

/** Flex alignment options. */
export type FlexAlign = 'start' | 'center' | 'end' | 'stretch' | 'baseline';

/** Flex justification options. */
export type FlexJustify = 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';

/** Contained max-width presets derived from fluid --base. */
export type ContainerMaxWidth = 'sm' | 'md' | 'lg' | 'xl' | 'full';

/** Props for the canonical AppShell layout container. */
export interface AppShellProps extends HTMLAttributes<HTMLDivElement> {
	/** Top region snippet (e.g. Navigation, Header, Toolbar). */
	top?: Snippet;
	/** Main content snippet (rendered in scrollable central viewport). */
	children: Snippet;
	/** Optional non-blocking floating banner/panel anchored at the bottom of the content viewport above the footer. */
	floatingBottom?: Snippet;
	/** Bottom region snippet (e.g. Footer, Action Bar, Status). */
	bottom?: Snippet;
	/** Whether to display subtle fade gradients when content overflows above/below. Default: true. */
	scrollFades?: boolean;
	/** Controla individualmente o fade superior. Se omitido, herda o valor de scrollFades. */
	scrollFadeTop?: boolean;
	/** Controla individualmente o fade inferior. Se omitido, herda o valor de scrollFades. */
	scrollFadeBottom?: boolean;
	/** Additional CSS classes. */
	class?: string;
}

/** Props for the semantic Section container. */
export interface SectionProps extends HTMLAttributes<HTMLElement> {
	/** Section content. */
	children?: Snippet;
	/** Vertical spacing between children. Default: 'md'. */
	gap?: Space;
	/** Inner padding token(s) (1 to 4 Space values). Default: 'none'. */
	padding?: SpacePadding;
	/** Centers the section with --container-max-width. Default: false. */
	contained?: boolean;
	/** Contained width preset ('sm' | 'md' | 'lg' | 'xl' | 'full'). Centers with margin-inline: auto. */
	maxWidth?: ContainerMaxWidth;
	/** Additional CSS classes. */
	class?: string;
}

/** Props for the horizontal Row flex primitive. */
export interface RowProps extends HTMLAttributes<HTMLDivElement> {
	/** Row content. */
	children?: Snippet;
	/** Spacing between items. Default: 'sm'. */
	gap?: Space;
	/** Inner padding token(s) (1 to 4 Space values). Default: 'none'. */
	padding?: SpacePadding;
	/** Cross-axis alignment. Default: 'center'. */
	align?: FlexAlign;
	/** Main-axis justification. Default: 'start'. */
	justify?: FlexJustify;
	/** Allows items to wrap onto multiple lines. Default: true. */
	wrap?: boolean;
	/** Expands to 100% width. Default: false. */
	fullWidth?: boolean;
	/** Additional CSS classes. */
	class?: string;
}

/** Props for the vertical Column flex primitive. */
export interface ColumnProps extends HTMLAttributes<HTMLDivElement> {
	/** Column content. */
	children?: Snippet;
	/** Spacing between items. Default: 'sm'. */
	gap?: Space;
	/** Inner padding token(s) (1 to 4 Space values). Default: 'none'. */
	padding?: SpacePadding;
	/** Cross-axis alignment. Default: 'stretch'. */
	align?: FlexAlign;
	/** Main-axis justification. Default: 'start'. */
	justify?: FlexJustify;
	/** Expands to 100% width. Default: false. */
	fullWidth?: boolean;
	/** Contained width preset ('sm' | 'md' | 'lg' | 'xl' | 'full'). Centers with margin-inline: auto. */
	maxWidth?: ContainerMaxWidth;
	/** Anchors the column to the top of the scroll container as a sticky bar. Default: false. */
	sticky?: boolean;
	/** Permite que a coluna expanda para ocupar todo o espaço vertical disponível no container pai (flex: 1; height: 100%). Default: false. */
	fill?: boolean;
	/** Additional CSS classes. */
	class?: string;
}

/** Props for the responsive CSS Grid primitive. */
export interface GridProps extends HTMLAttributes<HTMLDivElement> {
	/** Grid items. */
	children?: Snippet;
	/** Spacing between grid cells. Default: 'sm'. */
	gap?: Space;
	/** Inner padding token(s) (1 to 4 Space values). Default: 'none'. */
	padding?: SpacePadding;
	/** Fixed column count. If omitted, uses auto-fill with minItemWidth. */
	columns?: number;
	/** Responsive column count applied at >= 768px (md breakpoint). */
	columnsMd?: number;
	/** Stretches the last grid item across remaining columns when row is incomplete. Default: false. */
	fillLastItem?: boolean;
	/** Minimum item width for auto-fill grid (number in px or CSS string). Default: calc(var(--base) * 8). */
	minItemWidth?: number | string;
	/** Additional CSS classes. */
	class?: string;
}

/** Event handlers wired onto a DragHandle inside a SortableList. */
export interface SortableHandleProps {
	onpointerdown: (event: PointerEvent) => void;
	onpointermove: (event: PointerEvent) => void;
	onpointerup: (event: PointerEvent) => void;
	onpointercancel: (event: PointerEvent) => void;
	onlostpointercapture: (event: PointerEvent) => void;
	onkeydown: (event: KeyboardEvent) => void;
}

/** Options for createSortableList reactive controller. */
export interface SortableListOptions {
	/** Callback fired when an item is moved to a different index. */
	onReorder: (fromIndex: number, toIndex: number) => void;
	/** Optional getter returning the container element holding [data-sortable-item] children. */
	getListElement?: () => HTMLElement | undefined;
	/** Optional getter returning total item count (falls back to DOM query on list element). */
	getItemCount?: () => number;
	/** Optional getter returning whether the whole list is disabled. */
	isDisabled?: () => boolean;
}

/** Reactive controller returned by createSortableList. */
export interface SortableListController {
	readonly draggingIndex: number | null;
	readonly dropTargetIndex: number | null;
	readonly disabled: boolean;
	getHandleProps: (index: number, itemDisabled?: boolean) => SortableHandleProps;
	cancelDrag: () => void;
}

/** Context exposed to SortableItem children and nested DragHandle components. */
export interface SortableItemContext {
	readonly index: number;
	readonly isDragging: boolean;
	readonly isDropTarget: boolean;
	readonly disabled: boolean;
	readonly handleProps: SortableHandleProps;
}

/** Props for the vertical SortableList container primitive. */
export interface SortableListProps extends HTMLAttributes<HTMLDivElement> {
	/** Callback fired when an item is reordered via pointer drag or keyboard arrows. */
	onReorder: (fromIndex: number, toIndex: number) => void;
	/** Vertical spacing between items. Default: 'xs'. */
	gap?: Space;
	/** Disables reordering across all items in the list. Default: false. */
	disabled?: boolean;
	/** List items content (typically SortableItem elements). */
	children?: Snippet;
	/** Additional CSS classes. */
	class?: string;
	/** Additional inline styles. */
	style?: string;
}

/** Props for an individual SortableItem inside a SortableList. */
export interface SortableItemProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
	/** Zero-based index of this item in the list. */
	index: number;
	/** Disables dragging/reordering for this specific item. Default: false. */
	disabled?: boolean;
	/** Item content snippet (optionally receives SortableItemContext). */
	children?: Snippet<[SortableItemContext]>;
	/** Additional CSS classes. */
	class?: string;
	/** Additional inline styles. */
	style?: string;
}
