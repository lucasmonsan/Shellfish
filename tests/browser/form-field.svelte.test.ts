import '$lib/styles/index.css';
import { describe, it, expect } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { page } from 'vitest/browser';
import FormField from '$lib/components/forms/FormField.svelte';
import FormFieldPlateFixture from './FormFieldPlateFixture.svelte';

const rect = (el: Element) => el.getBoundingClientRect();

describe('FormField label plate', () => {
	for (const size of ['sm', 'md', 'lg'] as const) {
		it(`sits on the control border without covering content (${size})`, async () => {
			const { container } = render(FormFieldPlateFixture, { props: { size } });
			const fields = [...container.querySelectorAll('.form-field')];
			const [input, textarea, tags, slider] = fields.map((field) => ({
				field,
				plate: rect(field.querySelector('.label-group')!),
				control: field.querySelector('.control-area > *')!
			}));

			for (const { plate, control } of [input, textarea, tags]) {
				expect(plate.bottom).toBeGreaterThan(rect(control).top);
				expect(plate.top).toBeLessThan(rect(control).top);
			}
			// Sem moldura, a placa fica acima do controle
			expect(slider.plate.bottom).toBeLessThanOrEqual(rect(slider.control).top);

			const text = document.createRange();
			text.selectNodeContents(tags.control.querySelector('.label-content')!);
			expect(text.getBoundingClientRect().top).toBeGreaterThanOrEqual(tags.plate.bottom);

			const area = textarea.control.querySelector('textarea')!;
			const textTop = rect(area).top + parseFloat(getComputedStyle(area).paddingTop);
			expect(textTop).toBeGreaterThanOrEqual(textarea.plate.bottom);

			// Label longa truncada dentro do campo, sem encostar no que vem acima
			expect(input.plate.right).toBeLessThanOrEqual(rect(input.field).right);
			const above = rect(container.querySelector('[data-testid="above"]')!);
			expect(input.plate.top).toBeGreaterThanOrEqual(above.bottom);
		});
	}

	it('draws the help plate beside the label plate without covering the field', () => {
		const { container } = render(FormField, {
			props: { label: 'Rótulo longo '.repeat(12), forId: 'help', tooltip: 'Ajuda' }
		});
		const label = rect(container.querySelector('.label-group')!);
		const help = rect(container.querySelector('.help-plate')!);
		const target = rect(container.querySelector('.tooltip-trigger')!);
		const field = rect(container.querySelector('.form-field')!);

		expect(help.left).toBeGreaterThanOrEqual(label.right);
		expect(Math.abs(help.height - label.height)).toBeLessThanOrEqual(0.5);
		expect(Math.abs(help.bottom - label.bottom)).toBeLessThanOrEqual(0.5);
		expect(target.bottom).toBeLessThanOrEqual(help.bottom + 0.5);
		expect(target.width).toBeGreaterThanOrEqual(24);
		expect(target.height).toBeGreaterThanOrEqual(24);
		expect(target.right).toBeLessThanOrEqual(field.right);
	});

	it('keeps the label associated with its control', async () => {
		render(FormFieldPlateFixture);
		await expect.element(page.getByRole('textbox', { name: /Notas/ })).toBeVisible();
	});
});
