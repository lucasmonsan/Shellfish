import '$lib/styles/index.css';
import { describe, it, expect } from 'vitest';
import { render } from 'vitest-browser-svelte';
import FormField from '$lib/components/forms/FormField.svelte';

const rect = (el: Element) => el.getBoundingClientRect();

describe('FormField label', () => {
	it('sits above the control and wraps inside the field', () => {
		const { container } = render(FormField, {
			props: { label: 'Rótulo muito longo '.repeat(12), forId: 'plain', tooltip: 'Ajuda' }
		});
		const field = rect(container.querySelector('.form-field')!);
		const row = rect(container.querySelector('.label-row')!);
		const control = rect(container.querySelector('.control-area')!);
		const help = rect(container.querySelector('.tooltip-trigger')!);

		expect(row.bottom).toBeLessThanOrEqual(control.top);
		expect(help.right).toBeLessThanOrEqual(field.right);
		expect(container.querySelector('.tooltip-trigger svg')).not.toBeNull();
	});
});
