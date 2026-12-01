export const TABLE_CONTEXT_KEY = Symbol.for('shellfish:table:context');
export const TABLE_SECTION_CONTEXT_KEY = Symbol.for('shellfish:table:section');

export type TableSectionKind = 'head' | 'body' | 'foot';

export interface TableContext {
	getStriped: () => boolean;
	getHoverable: () => boolean;
	getDense: () => boolean;
}
