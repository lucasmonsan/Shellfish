import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { PALETTE_COLOR_IDS, SHELLFISH_THEME_TOKENS } from '$lib/types/tokens.js';
import { extractThemeTokens } from './contrast-invariants.test.js';

function walkDir(dir: string, fileList: string[] = []): string[] {
	const entries = fs.readdirSync(dir, { withFileTypes: true });
	for (const entry of entries) {
		const fullPath = path.join(dir, entry.name);
		if (entry.isDirectory()) {
			walkDir(fullPath, fileList);
		} else if (entry.isFile() && (entry.name.endsWith('.svelte') || entry.name.endsWith('.css'))) {
			fileList.push(fullPath);
		}
	}
	return fileList;
}

interface Violation {
	file: string;
	line: number;
	property: string;
	value: string;
	reason: string;
}

function checkCssForHardcodedValues(
	filePath: string,
	cssContent: string,
	lineOffset = 0
): Violation[] {
	const violations: Violation[] = [];
	const lines = cssContent.split('\n');

	// Propriedades estritamente sujeitas aos tokens
	const spacingProps =
		/^(padding|padding-top|padding-bottom|padding-left|padding-right|padding-inline|padding-block|margin|margin-top|margin-bottom|margin-left|margin-right|margin-inline|margin-block|gap|row-gap|column-gap)$/;
	const radiusProps =
		/^(border-radius|border-top-left-radius|border-top-right-radius|border-bottom-left-radius|border-bottom-right-radius)$/;
	const shadowProps = /^(box-shadow)$/;
	const outlineOrTransformProps = /^(outline|outline-offset|transform)$/;
	const dimensionProps = /^(width|height|min-width|max-width|min-height|max-height)$/;

	// Valores brutos não permitidos (ex: 12px, 0.5rem, 1em - exceto 0, 0px)
	const rawUnitRegex = /\b\d+(\.\d+)?(px|rem|em)\b/;
	const nonzeroUnitRegex = /\b(?!0(?:px|rem|em)\b)\d+(?:\.\d+)?(px|rem|em)\b/;

	function extractVarFallbacks(input: string): Array<{ full: string; fallback: string }> {
		const results: Array<{ full: string; fallback: string }> = [];
		const startRegex = /var\(\s*--[\w-]+\s*,/g;
		let match: RegExpExecArray | null;
		while ((match = startRegex.exec(input)) !== null) {
			let depth = 1;
			let pos = match.index + match[0].length;
			const fbStart = pos;
			while (pos < input.length && depth > 0) {
				if (input[pos] === '(') depth++;
				else if (input[pos] === ')') depth--;
				pos++;
			}
			if (depth === 0) {
				results.push({
					full: input.slice(match.index, pos),
					fallback: input.slice(fbStart, pos - 1).trim()
				});
			}
		}
		return results;
	}

	let inSrOnlyBlock = false;
	let braceDepth = 0;
	let srOnlyDepth = -1;

	for (let i = 0; i < lines.length; i++) {
		const rawLine = lines[i].trim();
		const currentLineNumber = i + 1 + lineOffset;

		// Ignora comentários CSS
		if (rawLine.startsWith('/*') || rawLine.startsWith('*') || rawLine.endsWith('*/')) continue;

		if (rawLine.includes('.sr-only') && rawLine.includes('{')) {
			inSrOnlyBlock = true;
			srOnlyDepth = braceDepth;
		}
		for (const ch of rawLine) {
			if (ch === '{') braceDepth++;
			else if (ch === '}') {
				braceDepth--;
				if (inSrOnlyBlock && braceDepth <= srOnlyDepth) {
					inSrOnlyBlock = false;
					srOnlyDepth = -1;
				}
			}
		}

		// Divide declaração "prop: value;"
		const colonIndex = rawLine.indexOf(':');
		if (colonIndex === -1) continue;

		const prop = rawLine.slice(0, colonIndex).trim().toLowerCase();
		const value = rawLine
			.slice(colonIndex + 1)
			.replace(';', '')
			.trim();

		// 1. Verificação de Espaçamento
		if (spacingProps.test(prop)) {
			// Permite: 0, 0px, auto, inherit, initial, unset
			const isAllowedLiteral = /^(0(px)?|auto|inherit|initial|unset)$/.test(value);
			if (!isAllowedLiteral && !value.includes('var(--space-') && !value.includes('var(--')) {
				if (rawUnitRegex.test(value)) {
					violations.push({
						file: filePath,
						line: currentLineNumber,
						property: prop,
						value,
						reason: `Espaçamento fixo detectado. Use 'var(--space-*)' da suíte.`
					});
				}
			}
		}

		// 2. Verificação de Raio de Borda
		if (radiusProps.test(prop)) {
			const isAllowedLiteral = /^(0(px)?|inherit|initial)$/.test(value);
			if (!isAllowedLiteral && !value.includes('var(--radius-') && !value.includes('var(--')) {
				if (rawUnitRegex.test(value)) {
					violations.push({
						file: filePath,
						line: currentLineNumber,
						property: prop,
						value,
						reason: `Raio de borda fixo detectado. Use 'var(--radius-*)' da suíte.`
					});
				}
			}
		}

		// 3. Verificação de Box Shadow
		if (shadowProps.test(prop)) {
			const isAllowedLiteral = /^(none|inherit|initial)$/.test(value);
			if (!isAllowedLiteral && !value.includes('var(--shadow-') && !value.includes('var(--')) {
				violations.push({
					file: filePath,
					line: currentLineNumber,
					property: prop,
					value,
					reason: `Sombra fixa detectada. Use 'var(--shadow-*)' da suíte.`
				});
			}
		}

		// 4. Verificação de Outline / Transform sem unidades literais não-zero
		if (outlineOrTransformProps.test(prop) && nonzeroUnitRegex.test(value)) {
			violations.push({
				file: filePath,
				line: currentLineNumber,
				property: prop,
				value,
				reason: `Unidade literal detectada em '${prop}'. Use tokens da suíte (var(--border-width), var(--space-*)).`
			});
		}

		// 5. Verificação de Dimensões sem unidades literais não-zero (exceto 1px em .sr-only)
		if (dimensionProps.test(prop) && nonzeroUnitRegex.test(value)) {
			const isSrOnlyPixel = inSrOnlyBlock && value === '1px';
			if (!isSrOnlyPixel) {
				violations.push({
					file: filePath,
					line: currentLineNumber,
					property: prop,
					value,
					reason: `Dimensão fixa detectada em '${prop}'. Derive de var(--base), var(--control-height*) ou var(--space-*).`
				});
			}
		}

		// 6. Proibição de fallbacks literais dentro de var(--token, fallback) (incluindo parênteses aninhados)
		for (const { full, fallback } of extractVarFallbacks(value)) {
			const isAllowedFallback =
				fallback.startsWith('var(--') ||
				fallback === '0' ||
				fallback === '0px' ||
				fallback === '100dvh' ||
				fallback.startsWith('repeat(');
			if (!isAllowedFallback) {
				violations.push({
					file: filePath,
					line: currentLineNumber,
					property: prop,
					value: full,
					reason: `Fallback literal proibido em '${full}'. Use apenas o token oficial.`
				});
			}
		}
	}

	return violations;
}

describe('Invariant Test: Zero Hardcoded Design Values in Library Code', () => {
	it('guarantees that all component styles in src/lib strictly use CSS variables', () => {
		const libDir = path.resolve('src/lib');
		const files = walkDir(libDir);

		const allViolations: Violation[] = [];

		for (const file of files) {
			const relativePath = path.relative(process.cwd(), file);

			// Ignora os arquivos declaradores de tokens
			if (relativePath.includes('variables.css') || relativePath.includes('modern-normalize.css')) {
				continue;
			}

			const content = fs.readFileSync(file, 'utf8');

			if (file.endsWith('.svelte')) {
				// Extrai bloco <style>...</style>
				const styleRegex = /<style[^>]*>([\s\S]*?)<\/style>/g;
				let match: RegExpExecArray | null;

				while ((match = styleRegex.exec(content)) !== null) {
					const beforeStyle = content.slice(0, match.index);
					const lineOffset = beforeStyle.split('\n').length - 1;
					const styleContent = match[1];

					const violations = checkCssForHardcodedValues(relativePath, styleContent, lineOffset);
					allViolations.push(...violations);
				}
			} else if (file.endsWith('.css')) {
				const violations = checkCssForHardcodedValues(relativePath, content, 0);
				allViolations.push(...violations);
			}
		}

		if (allViolations.length > 0) {
			const report = allViolations
				.map((v) => `  [VIOLAÇÃO] ${v.file}:${v.line} -> "${v.property}: ${v.value}" (${v.reason})`)
				.join('\n');

			expect.fail(
				`Foram encontrados valores fixos em componentes da biblioteca:\n\n${report}\n\nUse exclusivamente variáveis CSS da suíte.`
			);
		}

		expect(allViolations).toHaveLength(0);
	});

	it('guarantees that variables.css derives spacing, typography, and control heights from fluid --base', () => {
		const varsPath = path.resolve('src/lib/styles/variables.css');
		const content = fs.readFileSync(varsPath, 'utf8');

		expect(content).toContain('--base: clamp(');
		expect(content).toContain('--control-height: calc(var(--base)');
		expect(content).toContain('--space-xs: calc(var(--base)');
		expect(content).toContain('--space-sm: calc(var(--base)');
		expect(content).toContain('--space-md: var(--base)');
		expect(content).toContain('--text-sm: calc(var(--base)');
		expect(content).toContain('--text-md: var(--base)');
		expect(content.toLowerCase()).not.toContain('#ffffff');
		expect(content.toLowerCase()).not.toContain('#000000');
		expect(content.toLowerCase()).not.toContain('rgba(255, 255, 255');
		expect(content.toLowerCase()).not.toContain('rgba(0, 0, 0, 1)');
	});

	it('guarantees zero .shellfish-* class prefixes, zero positional slot props, and zero hardcoded hex colors in src/lib components', () => {
		const libDir = path.resolve('src/lib/components');
		const files = walkDir(libDir);

		for (const file of files) {
			const relativePath = path.relative(process.cwd(), file);
			const content = fs.readFileSync(file, 'utf8');

			expect(
				content.includes('shellfish-'),
				`Prefixo redundante '.shellfish-*' encontrado em ${relativePath}`
			).toBe(false);

			expect(
				/\b(leading|trailing|leftIcon|rightIcon)\??\s*:/.test(content),
				`Props de posição engessadas (leading/trailing/leftIcon/rightIcon) encontradas em ${relativePath}`
			).toBe(false);

			const styleMatch = /<style[^>]*>([\s\S]*?)<\/style>/.exec(content);
			if (styleMatch) {
				expect(
					/#[0-9a-fA-F]{3,8}\b/.test(styleMatch[1]),
					`Cor hexadecimal hardcoded encontrada no <style> de ${relativePath}`
				).toBe(false);
			}

			expect(
				/#[0-9a-fA-F]{3,8}\b/.test(content),
				`Cor hexadecimal hardcoded encontrada em ${relativePath}`
			).toBe(false);

			expect(
				/\brgba?\s*\(/.test(content),
				`Cor rgb/rgba hardcoded encontrada em ${relativePath} (use tokens de variables.css)`
			).toBe(false);

			expect(
				/\bz-index\s*:\s*-?\d+\b/.test(content),
				`z-index numérico literal proibido encontrado em ${relativePath} (use var(--layer-*))`
			).toBe(false);
		}
	});

	it('guarantees strict square radius identity (none/xs/sm only; zero full/md/lg/circle)', () => {
		const varsContent = fs.readFileSync(path.resolve('src/lib/styles/variables.css'), 'utf8');
		expect(varsContent).not.toContain('--radius-md');
		expect(varsContent).not.toContain('--radius-lg');
		expect(varsContent).not.toContain('--radius-full');
		expect(varsContent).not.toContain('9999px');

		const libFiles = walkDir(path.resolve('src/lib'));
		for (const file of libFiles) {
			const relativePath = path.relative(process.cwd(), file);
			const content = fs.readFileSync(file, 'utf8');

			expect(
				/\b(radius-full|--radius-full|--radius-md|--radius-lg|9999px)\b/.test(content),
				`Raio proibido encontrado em ${relativePath}`
			).toBe(false);
			expect(
				/border-radius\s*:\s*[^;]*50%/.test(content),
				`border-radius circular (50%) proibido encontrado em ${relativePath}`
			).toBe(false);
		}
	});

	it('guarantees 1:1 token parity between variables.css and SHELLFISH_THEME_TOKENS', () => {
		const varsContent = fs.readFileSync(path.resolve('src/lib/styles/variables.css'), 'utf8');
		const cssTokens = extractThemeTokens(varsContent);

		for (const theme of ['light', 'dark'] as const) {
			const cssTheme = cssTokens[theme];
			const tsTheme = SHELLFISH_THEME_TOKENS[theme];

			expect(tsTheme.bgPrimary.toLowerCase()).toBe(cssTheme['--bg-primary'].toLowerCase());
			expect(tsTheme.bgSecondary.toLowerCase()).toBe(cssTheme['--bg-secondary'].toLowerCase());
			expect(tsTheme.bgElevated.toLowerCase()).toBe(cssTheme['--bg-elevated'].toLowerCase());
			expect(tsTheme.textPrimary.toLowerCase()).toBe(cssTheme['--text-primary'].toLowerCase());
			expect(tsTheme.textSecondary.toLowerCase()).toBe(cssTheme['--text-secondary'].toLowerCase());
			expect(tsTheme.textMuted.toLowerCase()).toBe(cssTheme['--text-muted'].toLowerCase());
			expect(tsTheme.borderColor.toLowerCase()).toBe(cssTheme['--border-color'].toLowerCase());
			expect(tsTheme.borderStrong.toLowerCase()).toBe(cssTheme['--border-strong'].toLowerCase());

			for (const family of PALETTE_COLOR_IDS) {
				const tsFamily = tsTheme.palette[family];
				expect(tsFamily.base.toLowerCase()).toBe(cssTheme[`--palette-${family}`].toLowerCase());
				expect(tsFamily.hover.toLowerCase()).toBe(
					cssTheme[`--palette-${family}-hover`].toLowerCase()
				);
				expect(tsFamily.subtle.toLowerCase()).toBe(
					cssTheme[`--palette-${family}-subtle`].toLowerCase()
				);
				expect(tsFamily.text.toLowerCase()).toBe(
					cssTheme[`--palette-${family}-text`].toLowerCase()
				);
				expect(tsFamily.onSolid.toLowerCase()).toBe(
					cssTheme[`--palette-${family}-on-solid`].toLowerCase()
				);
			}
		}
	});

	it('enforces physical zero-bypass policy across src/ (no ignore directives, explicit any, pure white/black, or rogue !important)', () => {
		const srcFiles: string[] = [];
		function collectSrc(dir: string) {
			for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
				const full = path.join(dir, entry.name);
				if (entry.isDirectory()) {
					collectSrc(full);
				} else if (
					entry.isFile() &&
					/\.(svelte|ts|js|css)$/.test(entry.name) &&
					!entry.name.endsWith('.d.ts')
				) {
					srcFiles.push(full);
				}
			}
		}
		collectSrc(path.resolve('src'));

		const bypassPatterns = [
			new RegExp(['@ts-', '(?:ignore|nocheck|expect-error)'].join('')),
			new RegExp(['eslint-', 'disable'].join('')),
			new RegExp(['prettier-', 'ignore'].join('')),
			new RegExp(['svelte-', 'ignore'].join('')),
			/(?:\bas\s+any\b|:\s*any\b)/
		];
		const importantPattern = new RegExp(['!', 'important'].join(''));

		for (const file of srcFiles) {
			const rel = path.relative(process.cwd(), file);
			const content = fs.readFileSync(file, 'utf8');

			for (const pattern of bypassPatterns) {
				expect(
					pattern.test(content),
					`Diretiva de supressão ou "any" explícito proibido em ${rel}`
				).toBe(false);
			}

			expect(
				/#(?:ffffff|000000)\b/i.test(content),
				`Branco/preto puro (#ffffff/#000000) proibido encontrado em ${rel}`
			).toBe(false);

			if (!rel.endsWith('variables.css') && !rel.endsWith('index.css')) {
				expect(
					importantPattern.test(content),
					`Uso de "!important" proibido encontrado em ${rel}`
				).toBe(false);
			} else {
				// Em variables.css e index.css, !important só é permitido dentro de blocos globais de acessibilidade/low-perf
				const lines = content.split('\n');
				let depth = 0;
				let allowedBlockDepth = -1;
				for (let idx = 0; idx < lines.length; idx++) {
					const line = lines[idx];
					if (
						allowedBlockDepth === -1 &&
						(/data-low-perf=['"]true['"]/.test(line) ||
							/prefers-reduced-motion\s*:\s*reduce/.test(line) ||
							/prefers-reduced-transparency\s*:\s*reduce/.test(line)) &&
						line.includes('{')
					) {
						allowedBlockDepth = depth;
					}
					if (importantPattern.test(line)) {
						expect(
							allowedBlockDepth !== -1,
							`"!important" fora de bloco de acessibilidade/low-perf em ${rel}:${idx + 1}`
						).toBe(true);
					}
					for (const ch of line) {
						if (ch === '{') depth++;
						else if (ch === '}') {
							depth--;
							if (allowedBlockDepth !== -1 && depth <= allowedBlockDepth) {
								allowedBlockDepth = -1;
							}
						}
					}
				}
			}
		}
	});

	it('enforces strict cohesion: zero fractional sub-pixel borders, zero ad-hoc font-size calcs, and zero non-token horizontal paddings', () => {
		const libDir = path.resolve('src/lib/components');
		const files = walkDir(libDir);
		const cohesionViolations: string[] = [];

		for (const file of files) {
			const relativePath = path.relative(process.cwd(), file);
			const content = fs.readFileSync(file, 'utf8');
			const styleMatch = /<style[^>]*>([\s\S]*?)<\/style>/.exec(content);
			if (!styleMatch) continue;

			const beforeStyle = content.slice(0, styleMatch.index);
			const lineOffset = beforeStyle.split('\n').length - 1;
			const lines = styleMatch[1].split('\n');

			for (let i = 0; i < lines.length; i++) {
				const rawLine = lines[i].trim();
				const lineNum = i + 1 + lineOffset;

				if (rawLine.startsWith('/*') || rawLine.startsWith('*') || rawLine.endsWith('*/')) continue;
				const colonIndex = rawLine.indexOf(':');
				if (colonIndex === -1) continue;

				const prop = rawLine.slice(0, colonIndex).trim().toLowerCase();
				const value = rawLine
					.slice(colonIndex + 1)
					.replace(';', '')
					.trim();

				// 1. Proíbe bordas sub-pixel fracionárias ou literais 1px sem token
				if (
					prop.startsWith('border') &&
					(/calc\(var\(--border-width\)\s*\*\s*0\.\d+\)/.test(value) ||
						/\b1px\s+(solid|dashed|dotted)\b/.test(value))
				) {
					cohesionViolations.push(
						`  [BORDA NÃO-TOKENIZADA] ${relativePath}:${lineNum} -> "${prop}: ${value}" (Use estritamente 'var(--border-width)' para espessura uniforme na suíte)`
					);
				}

				// 2. Proíbe font-size inventado via calc(...) fora da escala --text-*
				if (prop === 'font-size' && value.includes('calc(')) {
					cohesionViolations.push(
						`  [FONTE FORA DA ESCALA] ${relativePath}:${lineNum} -> "${prop}: ${value}" (Use exclusivamente tokens 'var(--text-*)' ou 'inherit')`
					);
				}

				// 3. Proíbe paddings usando calc(var(--base) * ...) em vez de --space-* ou --control-padding-*
				if (prop.startsWith('padding') && /calc\(var\(--base\)/.test(value)) {
					cohesionViolations.push(
						`  [PADDING AD-HOC] ${relativePath}:${lineNum} -> "${prop}: ${value}" (Use exclusivamente 'var(--control-padding-*)' ou 'var(--space-*)')`
					);
				}
			}
		}

		if (cohesionViolations.length > 0) {
			expect.fail(
				`Violações de Coesão de Tokens detectadas nos componentes:\n\n${cohesionViolations.join('\n')}`
			);
		}

		expect(cohesionViolations).toHaveLength(0);
	});
});
