import '$lib/styles/index.css';
import { describe, it, expect } from 'vitest';
import { createRawSnippet } from 'svelte';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import FormField from '$lib/components/forms/FormField.svelte';

const children = createRawSnippet(() => ({ render: () => '<input id="plain" />' }));
const rect = (el: Element) => el.getBoundingClientRect();

describe('FormField label', () => {
	it('sits above the control and wraps inside the field', () => {
		const { container } = render(FormField, {
			props: {
				label: 'Rótulo muito longo '.repeat(12),
				forId: 'plain',
				tooltip: 'Ajuda',
				children
			}
		});
		const field = rect(container.querySelector('.form-field')!);
		const row = rect(container.querySelector('.label-row')!);
		const control = rect(container.querySelector('.control-area')!);
		const help = rect(container.querySelector('.tooltip-trigger')!);

		expect(row.bottom).toBeLessThanOrEqual(control.top);
		expect(help.right).toBeLessThanOrEqual(field.right);
		expect(container.querySelector('.tooltip-trigger svg')).not.toBeNull();
	});

	it('adds no space below the label when the control lives outside the field', () => {
		const { container } = render(FormField, { props: { label: 'Conteúdo', forId: 'outside' } });
		const field = rect(container.querySelector('.form-field')!);
		const row = rect(container.querySelector('.label-row')!);

		expect(field.bottom).toBe(row.bottom);
	});

	it('keeps the label readable on phones', async () => {
		const { container } = render(FormField, { props: { label: 'Fibra', forId: 'size' } });
		const label = container.querySelector('label')!;
		const size = () => parseFloat(getComputedStyle(label).fontSize);

		await page.viewport(1280, 800);
		expect(size()).toBeCloseTo(11.7, 1);
		await page.viewport(375, 812);
		expect(size()).toBeCloseTo(10.5, 1);
	});
});
