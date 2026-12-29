import { describe, it, expect } from 'vitest';
import { render } from 'svelte/server';
import TabsTestFixture from './TabsTestFixture.svelte';
import TabsNavRouteFixture from './TabsNavRouteFixture.svelte';

describe('Tabs Navigation Primitive (WAI-ARIA APG & SSR)', () => {
	it('renders semantic tablist, tabs, and active tabpanel with matching aria associations in SSR', () => {
		const result = render(TabsTestFixture, {
			props: {
				value: 'extrato'
			}
		});

		expect(result.body).toContain('role="tablist"');
		expect(result.body).toContain('aria-label="Minhas Abas"');
		expect(result.body).toContain('aria-orientation="horizontal"');

		// Abas presentes
		expect(result.body).toContain('role="tab"');
		expect(result.body).toContain('Extrato');
		expect(result.body).toContain('Gráficos');
		expect(result.body).toContain('Metas');

		// Painel ativo
		expect(result.body).toContain('role="tabpanel"');
		expect(result.body).toContain('Conteúdo do Extrato');
	});

	it('renders semantic <nav> with route links (<a>) when asNav and href are provided', () => {
		const result = render(TabsNavRouteFixture, {
			props: {
				value: '/votar'
			}
		});

		// Deve renderizar elemento semântico <nav> em vez de <div role="tablist">
		expect(result.body).toContain('<nav');
		expect(result.body).toContain('aria-label="Navegação Principal"');
		expect(result.body).toContain('tablist');
		expect(result.body).toContain('as-nav');
		expect(result.body).toContain('clean');
		expect(result.body).toContain('full-width');

		// Deve renderizar tags <a> semânticas com href
		expect(result.body).toContain('<a');
		expect(result.body).toMatch(/<a[^>]*class="[^"]*\btab\b[^"]*\bfull-width\b/);
		expect(result.body).toContain('href="/"');
		expect(result.body).toContain('href="/votar"');
		expect(result.body).toContain('href="/fiscalizar"');

		// Aba ativa deve ter aria-current="page" e classe .selected
		expect(result.body).toContain('aria-current="page"');
		expect(result.body).toContain('selected');
	});

	it('renders width sizing classes correctly for full, auto, and flex variants', () => {
		const fullResult = render(TabsTestFixture, {
			props: { width: 'full' }
		});
		expect(fullResult.body).toContain('width-full');
		expect(fullResult.body).toContain('data-width="full"');

		const flexResult = render(TabsTestFixture, {
			props: { width: 'flex' }
		});
		expect(flexResult.body).toContain('width-flex');
		expect(flexResult.body).toContain('data-width="flex"');

		const autoResult = render(TabsTestFixture, {
			props: { width: 'auto' }
		});
		expect(autoResult.body).toContain('width-auto');
		expect(autoResult.body).toContain('data-width="auto"');
	});

	it('applies size classes (sm, md, lg) to tablist matching Tabs size context', () => {
		for (const size of ['sm', 'md', 'lg'] as const) {
			const res = render(TabsTestFixture, { props: { size } });
			expect(res.body).toMatch(new RegExp(`class="[^"]*\\btablist\\b[^"]*\\b${size}\\b`));
			expect(res.body).toContain('fit-height');
		}

		const navRes = render(TabsNavRouteFixture, { props: { value: '/votar' } });
		expect(navRes.body).not.toContain('fit-height');

		const verticalRes = render(TabsTestFixture, { props: { orientation: 'vertical' } });
		expect(verticalRes.body).not.toContain('fit-height');
	});
});
