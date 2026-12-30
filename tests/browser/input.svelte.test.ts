import '$lib/styles/index.css';
import { describe, it, expect, vi } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { page } from 'vitest/browser';
import Input from '$lib/components/forms/Input.svelte';

describe('Input Interactive Browser Component Test', () => {
	it('renders text input and responds to user typing', async () => {
		const handleInput = vi.fn();
		render(Input, {
			props: {
				placeholder: 'Digite seu nome',
				oninput: handleInput
			}
		});

		const input = page.getByPlaceholder('Digite seu nome');
		await expect.element(input).toBeVisible();

		await input.fill('Lucas Monsan');
		await expect.element(input).toHaveValue('Lucas Monsan');
		expect(handleInput).toHaveBeenCalled();
	});

	it('respects disabled state and prevents user typing', async () => {
		render(Input, {
			props: {
				placeholder: 'Campo desabilitado',
				disabled: true
			}
		});

		const input = page.getByPlaceholder('Campo desabilitado');
		await expect.element(input).toBeDisabled();
	});

	it('respects readonly state and prevents value mutation', async () => {
		render(Input, {
			props: {
				placeholder: 'Apenas leitura',
				value: 'Fixo',
				readonly: true
			}
		});

		const input = page.getByPlaceholder('Apenas leitura');
		await expect.element(input).toHaveAttribute('readonly');
		await expect.element(input).toHaveValue('Fixo');
	});

	it('renders invalid state with aria-invalid="true"', async () => {
		render(Input, {
			props: {
				placeholder: 'Campo com erro',
				invalid: true
			}
		});

		const input = page.getByPlaceholder('Campo com erro');
		await expect.element(input).toHaveAttribute('aria-invalid', 'true');
	});
});

describe('Input type="number" stepper', () => {
	const increase = () => page.getByRole('button', { name: 'Aumentar' });
	const decrease = () => page.getByRole('button', { name: 'Diminuir' });

	it('steps within min and max and dispatches input and change', async () => {
		const oninput = vi.fn();
		const onchange = vi.fn();
		render(Input, {
			props: { type: 'number', value: 1, min: 0, max: 2, oninput, onchange, 'aria-label': 'Q' }
		});
		const input = page.getByRole('spinbutton');
		await increase().click();
		await expect.element(input).toHaveValue(2);
		await expect.element(increase()).toBeDisabled();
		expect(oninput).toHaveBeenCalledTimes(1);
		expect(onchange).toHaveBeenCalledTimes(1);
		await decrease().click();
		await decrease().click();
		await expect.element(input).toHaveValue(0);
		await expect.element(decrease()).toBeDisabled();
	});

	it('honors decimal steps and step="any"', async () => {
		const first = render(Input, { props: { type: 'number', value: 0.1, step: 0.1 } });
		await increase().click();
		await expect.element(page.getByRole('spinbutton')).toHaveValue(0.2);
		first.unmount();
		render(Input, { props: { type: 'number', value: 1.25, step: 'any', max: 2 } });
		await increase().click();
		await expect.element(page.getByRole('spinbutton')).toHaveValue(2);
	});

	it('disables both buttons when disabled or readonly', async () => {
		const first = render(Input, { props: { type: 'number', value: 1, disabled: true } });
		await expect.element(increase()).toBeDisabled();
		first.unmount();
		render(Input, { props: { type: 'number', value: 1, readonly: true } });
		await expect.element(decrease()).toBeDisabled();
	});

	for (const size of ['sm', 'md', 'lg'] as const) {
		it(`stacks the chevrons in a full-height column with increase on top (${size})`, async () => {
			const { container } = render(Input, { props: { type: 'number', value: 1, size } });
			const rect = (selector: string) => container.querySelector(selector)!.getBoundingClientRect();
			const field = rect('.input-container');
			const column = rect('.stepper');
			const [up, down] = [...container.querySelectorAll('.step')];

			expect(up.getAttribute('aria-label')).toBe('Aumentar');
			expect(up.getBoundingClientRect().bottom).toBeLessThanOrEqual(
				down.getBoundingClientRect().top + 0.5
			);
			expect(Math.abs(column.height - (field.height - 4))).toBeLessThanOrEqual(0.5);
			expect(Math.abs(column.right - (field.right - 2))).toBeLessThanOrEqual(0.5);
			for (const button of [up, down]) {
				const box = button.getBoundingClientRect();
				const icon = button.querySelector('svg')!.getBoundingClientRect();
				expect(Math.abs(box.x + box.width / 2 - (icon.x + icon.width / 2))).toBeLessThan(0.6);
				expect(Math.abs(box.y + box.height / 2 - (icon.y + icon.height / 2))).toBeLessThan(0.6);
			}
		});
	}

	it('renders no stepper on other types', async () => {
		render(Input, { props: { type: 'text' } });
		await expect.element(increase()).not.toBeInTheDocument();
	});
});
