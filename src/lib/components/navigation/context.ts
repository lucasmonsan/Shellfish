export const TABS_CONTEXT_KEY = Symbol.for('shellfish:tabs:context');
export const TABLIST_CONTEXT_KEY = Symbol.for('shellfish:tablist:context');

export interface TabsContext {
	getValue: () => string | undefined;
	selectTab: (value: string) => void;
	getOrientation: () => 'horizontal' | 'vertical';
	getActivation: () => 'automatic' | 'manual';
	getSize: () => string;
	getBaseId: () => string;
}

export interface TabListContext {
	getFullWidth: () => boolean;
	isBoxedHorizontal?: () => boolean;
}
