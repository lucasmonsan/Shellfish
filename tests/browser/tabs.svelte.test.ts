import { describe, it, expect } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { page } from 'vitest/browser';
import TabsTestFixture from '../TabsTestFixture.svelte';

describe('Tabs Interactive Browser Component Test', () => {
	it('switches active tab and panel on click and updates aria-selected attributes', async () => {
		render(TabsTestFixture, {
			props: {
				value: 'extrato'
			}
		});

		const tablist = page.getByRole('tablist');
		await expect.element(tablist).toBeVisible();

		const extratoTab = page.getByRole('tab', { name: 'Extrato' });
		const graficosTab = page.getByRole('tab', { name: 'Gráficos' });

		await expect.element(extratoTab).toHaveAttribute('aria-selected', 'true');
		await expect.element(graficosTab).toHaveAttribute('aria-selected', 'false');

		// Painel inicial
		const extratoPanel = page.getByTestId('panel-extrato');
		await expect.element(extratoPanel).toBeVisible();

		// Clica na aba Gráficos
		await graficosTab.click();

		await expect.element(graficosTab).toHaveAttribute('aria-selected', 'true');
		await expect.element(extratoTab).toHaveAttribute('aria-selected', 'false');

		// Novo painel deve estar visível
		const graficosPanel = page.getByTestId('panel-graficos');
		await expect.element(graficosPanel).toBeVisible();
	});

	it('scales tablist computed height strictly with sm < md < lg', async () => {
		const sm = render(TabsTestFixture, { props: { value: 'extrato', size: 'sm' } });
		const smHeight = sm.container.querySelector('[role="tablist"]')!.getBoundingClientRect().height;
		sm.unmount();

		const md = render(TabsTestFixture, { props: { value: 'extrato', size: 'md' } });
		const mdHeight = md.container.querySelector('[role="tablist"]')!.getBoundingClientRect().height;
		md.unmount();

		const lg = render(TabsTestFixture, { props: { value: 'extrato', size: 'lg' } });
		const lgHeight = lg.container.querySelector('[role="tablist"]')!.getBoundingClientRect().height;
		lg.unmount();

		expect(smHeight).toBeLessThan(mdHeight);
		expect(mdHeight).toBeLessThan(lgHeight);
	});

	it('keeps tabs fitted inside the default horizontal tablist inner box across sizes', async () => {
		for (const size of ['sm', 'md', 'lg'] as const) {
			const view = render(TabsTestFixture, { props: { value: 'extrato', size } });
			const tablist = view.container.querySelector('[role="tablist"]') as HTMLElement;
			const tab = view.container.querySelector('[role="tab"]') as HTMLElement;
			const listStyle = window.getComputedStyle(tablist);
			const listRect = tablist.getBoundingClientRect();
			const tabRect = tab.getBoundingClientRect();
			const insetTop = parseFloat(listStyle.borderTopWidth) + parseFloat(listStyle.paddingTop);
			const insetBottom =
				parseFloat(listStyle.borderBottomWidth) + parseFloat(listStyle.paddingBottom);

			expect(tabRect.top).toBeGreaterThanOrEqual(listRect.top + insetTop - 0.5);
			expect(tabRect.bottom).toBeLessThanOrEqual(listRect.bottom - insetBottom + 0.5);
			view.unmount();
		}
	});
});
