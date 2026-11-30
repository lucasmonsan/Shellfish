// Tipos do Shellfish
export * from './types/index.js';

// Utilitários Reativos de i18n (Svelte 5 Runes)
export {
	i18n,
	t,
	translations,
	createI18n,
	setI18n,
	getI18n,
	parseAcceptLanguage,
	I18N_CONTEXT_KEY
} from './utils/i18n.svelte.js';

// Layout & Viewport Primitives
export * from './components/layout/index.js';
export { resolveSpacePadding, type ResolvedSpacePadding } from './utils/spacing.js';
export {
	createSortableList,
	SORTABLE_LIST_CONTEXT_KEY,
	SORTABLE_ITEM_CONTEXT_KEY
} from './utils/sortable.svelte.js';

// Action Components
export * from './components/actions/index.js';

// Display & Surface Components
export * from './components/display/index.js';

// Feedback & Loading
export * from './components/feedback/index.js';
export { toast } from './utils/toast.svelte.js';

// Curated Icons
export * from './components/icons/index.js';

// Navigation Primitives (Tabs)
export * from './components/navigation/index.js';

// Overlay & Floating Primitives
export * from './components/overlay/index.js';
export { overlayStack, type OverlayConfig } from './utils/overlay.svelte.js';

// Form Primitives & Controls
export * from './components/forms/index.js';
