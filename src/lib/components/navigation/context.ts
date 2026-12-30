export const TABS_CONTEXT_KEY = Symbol.for('shellfish:tabs:context');
export const TABLIST_CONTEXT_KEY = Symbol.for('shellfish:tablist:context');

export interface TabsContext {
	getValue: () => string | undefined;
	selectTab: (value: string) => void;
	/** Ativação por clique/Enter/Espaço: recolhe a aba ativa quando `collapsible`. */
	activateTab: (value: string) => void;
	/** Verdadeiro quando `collapsible` e nenhuma aba está selecionada. */
	isCollapsed: () => boolean;
	getOrientation: () => 'horizontal' | 'vertical';
	getActivation: () => 'automatic' | 'manual';
	getSize: () => string;
	getBaseId: () => string;
}

export interface TabListContext {
	getFullWidth: () => boolean;
	isBoxedHorizontal?: () => boolean;
	/** Aba que recebe o foco por Tab quando nenhuma está selecionada. */
	getEntryValue: () => string | undefined;
}
