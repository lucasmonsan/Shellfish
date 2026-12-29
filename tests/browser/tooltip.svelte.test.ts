import { describe, it, expect } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { page, userEvent } from 'vitest/browser';
import { createRawSnippet } from 'svelte';
import Tooltip from '$lib/components/overlay/Tooltip.svelte';
import FormField from '$lib/components/forms/FormField.svelte';
import TooltipTestFixture from './TooltipTestFixture.svelte';

describe('Tooltip Interactive Browser Component Test', () => {
	it('reveals tooltip on hover and links aria-describedby', async () => {
		render(TooltipTestFixture);

		const triggerBtn = page.getByRole('button', { name: 'Ação com Dica' });
		await expect.element(triggerBtn).toBeVisible();

		// Inicialmente sem tooltip visível
		const tooltip = page.getByRole('tooltip');
		await expect.element(tooltip).not.toBeInTheDocument();

		// Passa o mouse sobre o botão
		await triggerBtn.hover();

		await expect.element(tooltip).toBeVisible();
		await expect.element(tooltip).toHaveTextContent('Informação de ajuda');

		// aria-describedby deve estar presente no botão
		await expect.element(triggerBtn).toHaveAttribute('aria-describedby');

		// Pressiona Escape para descartar o tooltip
		await userEvent.keyboard('{Escape}');
		await expect.element(tooltip).not.toBeInTheDocument();
	});

	it('passes aria-describedby to children snippet when active', async () => {
		render(Tooltip, {
			props: {
				text: 'Dica via children',
				delay: 0,
				style: 'margin-top: 80px;',
				children: createRawSnippet<[ariaDescribedBy: string | undefined]>((describedBy) => ({
					render: () =>
						`<button type="button" aria-describedby="${describedBy() || ''}">Botão com Children</button>`
				}))
			}
		});

		const btn = page.getByRole('button', { name: 'Botão com Children' });
		await btn.hover();

		const tooltip = page.getByRole('tooltip');
		await expect.element(tooltip).toBeVisible();
		await expect.element(btn).toHaveAttribute('aria-describedby');
	});

	it('allows pointer hover directly over the tooltip bubble without disappearing (WCAG 2.1 SC 1.4.13)', async () => {
		render(TooltipTestFixture);

		const triggerBtn = page.getByRole('button', { name: 'Ação com Dica' });
		await triggerBtn.hover();

		const tooltip = page.getByRole('tooltip');
		await expect.element(tooltip).toBeVisible();

		// Move o ponteiro diretamente sobre a bolha do tooltip
		await tooltip.hover();
		// O tooltip deve permanecer visível!
		await expect.element(tooltip).toBeVisible();
	});

	it('cancels scheduled RAF when pointer leaves immediately without flickering', async () => {
		render(Tooltip, {
			props: {
				text: 'Dica rápida',
				delay: 0,
				children: createRawSnippet(() => ({
					render: () => '<button type="button">Alvo Rápido</button>'
				}))
			}
		});

		const btn = page.getByRole('button', { name: 'Alvo Rápido' });

		// Simula entrada e saída imediata no mesmo ciclo de eventos (flicker)
		btn.element().dispatchEvent(new PointerEvent('pointerenter', { bubbles: true }));
		btn.element().dispatchEvent(new PointerEvent('pointerleave', { bubbles: true }));

		// Aguarda a resolução dos frames de animação
		await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

		// O tooltip não deve ter a classe .visible
		const tooltipEl = document.querySelector('[role="tooltip"]');
		if (tooltipEl) {
			expect(tooltipEl.classList.contains('visible')).toBe(false);
		}
	});

	it('smoothly unmounts tooltip bubble after pointer leaves', async () => {
		render(Tooltip, {
			props: {
				text: 'Dica com Saída',
				delay: 0,
				children: createRawSnippet(() => ({
					render: () => '<button type="button">Alvo Saída</button>'
				}))
			}
		});

		const btn = page.getByRole('button', { name: 'Alvo Saída' });
		await btn.hover();

		const tooltip = page.getByRole('tooltip');
		await expect.element(tooltip).toBeVisible();

		// Desloca o ponteiro para fora do elemento
		btn.element().dispatchEvent(new PointerEvent('pointerleave', { bubbles: true }));

		// Após a transição de saída (200ms), a bolha deve ser desmontada do DOM
		await expect.element(tooltip).not.toBeInTheDocument();
	});

	it('toggles tooltip on click/tap with aria-expanded and closes on outside click or Escape', async () => {
		render(TooltipTestFixture);

		const btn = page.getByRole('button', { name: 'Ajuda Interativa' });
		const tooltip = page.getByRole('tooltip');

		await expect.element(btn).toHaveAttribute('aria-expanded', 'false');
		await expect.element(tooltip).not.toBeInTheDocument();

		// Clique abre e fixa o tooltip
		await btn.click();
		await expect.element(tooltip).toBeVisible();
		await expect.element(tooltip).toHaveTextContent('Dica interativa para touch');
		await expect.element(btn).toHaveAttribute('aria-expanded', 'true');

		// Clique fora fecha o tooltip
		document.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
		await expect.element(tooltip).not.toBeInTheDocument();
		await expect.element(btn).toHaveAttribute('aria-expanded', 'false');

		// Reabre por clique e fecha com Escape
		await btn.click();
		await expect.element(tooltip).toBeVisible();
		await userEvent.keyboard('{Escape}');
		await expect.element(tooltip).not.toBeInTheDocument();
	});

	it('positions tooltip with fixed coordinates so it escapes overflow-clipped modal containers', async () => {
		const container = document.createElement('div');
		container.style.cssText =
			'position: relative; width: 120px; height: 60px; overflow: hidden; margin: 100px;';
		document.body.appendChild(container);

		try {
			render(Tooltip, {
				target: container,
				props: {
					text: 'Texto longo de ajuda que não deve ser cortado pelo overflow do modal',
					placement: 'top',
					delay: 0,
					trigger: createRawSnippet(() => ({
						render: () => '<button type="button">Ajuda Modal</button>'
					}))
				}
			});

			const btn = page.getByRole('button', { name: 'Ajuda Modal' });
			await btn.hover();

			const tooltip = page.getByRole('tooltip');
			await expect.element(tooltip).toBeVisible();

			const bubbleEl = document.querySelector('[role="tooltip"]') as HTMLElement;
			expect(window.getComputedStyle(bubbleEl).position).toBe('fixed');
			const rect = bubbleEl.getBoundingClientRect();
			expect(rect.left).toBeGreaterThanOrEqual(8);
			expect(rect.right).toBeLessThanOrEqual(window.innerWidth - 8);
		} finally {
			container.remove();
		}
	});

	it('FormField help button toggles tooltip without focusing input while clicking label focuses input', async () => {
		render(FormField, {
			props: {
				label: 'Token secreto',
				forId: 'secret-token-input',
				tooltip: 'Gerado nas configurações da conta.',
				style: 'margin: 80px;',
				children: createRawSnippet(() => ({
					render: () => '<input id="secret-token-input" type="text" />'
				}))
			}
		});

		const input = page.getByLabelText('Token secreto', { exact: true });
		const helpBtn = page.getByRole('button', { name: 'Ajuda sobre Token secreto' });
		const tooltip = page.getByRole('tooltip');

		// Clicar no botão ? abre apenas o tooltip sem focar o input
		await helpBtn.click();
		await expect.element(tooltip).toBeVisible();
		await expect.element(tooltip).toHaveTextContent('Gerado nas configurações da conta.');
		await expect.element(helpBtn).toHaveAttribute('aria-expanded', 'true');
		expect(document.activeElement?.id).not.toBe('secret-token-input');

		// Clicar no texto da label continua focando o input normalmente
		const labelText = page.getByText('Token secreto');
		await labelText.click();
		await expect.element(input).toHaveFocus();
		await expect.element(tooltip).not.toBeInTheDocument();
	});

	it('keeps FormField label-row and input top aligned between fields with and without tooltip', async () => {
		const grid = document.createElement('div');
		grid.style.cssText = 'display: grid; grid-template-columns: 1fr 1fr; gap: 16px; padding: 64px;';
		document.body.appendChild(grid);

		try {
			const withTooltip = render(FormField, {
				target: grid,
				props: {
					label: 'Com ajuda',
					forId: 'align-with-tooltip',
					tooltip: 'Explicação curta.',
					children: createRawSnippet(() => ({
						render: () => '<input id="align-with-tooltip" type="text" />'
					}))
				}
			});
			const withoutTooltip = render(FormField, {
				target: grid,
				props: {
					label: 'Sem ajuda',
					forId: 'align-without-tooltip',
					children: createRawSnippet(() => ({
						render: () => '<input id="align-without-tooltip" type="text" />'
					}))
				}
			});

			const rowWith = grid.querySelectorAll('.label-row')[0]!.getBoundingClientRect();
			const rowWithout = grid.querySelectorAll('.label-row')[1]!.getBoundingClientRect();
			expect(Math.abs(rowWith.height - rowWithout.height)).toBeLessThanOrEqual(0.5);

			const inputWith = grid.querySelector('#align-with-tooltip')!.getBoundingClientRect();
			const inputWithout = grid.querySelector('#align-without-tooltip')!.getBoundingClientRect();
			expect(Math.abs(inputWith.top - inputWithout.top)).toBeLessThanOrEqual(0.5);

			const helpBtnRect = grid.querySelector('.tooltip-trigger')!.getBoundingClientRect();
			expect(Math.round(helpBtnRect.width)).toBeGreaterThanOrEqual(24);
			expect(Math.round(helpBtnRect.height)).toBeGreaterThanOrEqual(24);

			withTooltip.unmount();
			withoutTooltip.unmount();
		} finally {
			grid.remove();
		}
	});
});
