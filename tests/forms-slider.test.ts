import { describe, it, expect } from 'vitest';
import { render } from 'svelte/server';
import { Slider } from '$lib/index.js';

describe('Slider Form Primitive', () => {
	it('renders native range input with min, max, step, value, and W3C ARIA attributes', () => {
		const result = render(Slider, {
			props: {
				id: 'volume-slider',
				value: 60,
				min: 0,
				max: 100,
				step: 5,
				label: 'Volume'
			}
		});

		expect(result.body).toContain('slider-root md');
		expect(result.body).toContain('<input');
		expect(result.body).toContain('type="range"');
		expect(result.body).toContain('id="volume-slider"');
		expect(result.body).toContain('min="0"');
		expect(result.body).toContain('max="100"');
		expect(result.body).toContain('step="5"');
		expect(result.body).toContain('value="60"');
		expect(result.body).toContain('aria-valuemin="0"');
		expect(result.body).toContain('aria-valuemax="100"');
		expect(result.body).toContain('aria-valuenow="60"');
		expect(result.body).toContain('for="volume-slider"');
		expect(result.body).toContain('>Volume</label>');
		expect(result.body).toContain('--slider-ratio: 0.6;');
	});

	it('renders formatted value output and aria-valuetext when showValue and formatValue are set', () => {
		const result = render(Slider, {
			props: {
				id: 'crossfade-slider',
				value: 4.5,
				min: 0,
				max: 12,
				step: 0.5,
				label: 'Crossfade',
				showValue: true,
				formatValue: (v: number) => `${v}s`
			}
		});

		expect(result.body).toContain('<output class="value-display');
		expect(result.body).toContain('for="crossfade-slider"');
		expect(result.body).toContain('>4.5s</output>');
		expect(result.body).toContain('aria-valuetext="4.5s"');
	});

	it('supports helper message and wires aria-describedby', () => {
		const result = render(Slider, {
			props: {
				id: 'transition-slider',
				label: 'Transition',
				helper: 'Adjust duration in seconds'
			}
		});

		expect(result.body).toContain('id="transition-slider-helper"');
		expect(result.body).toContain('aria-describedby="transition-slider-helper"');
		expect(result.body).toContain('Adjust duration in seconds');
	});

	it('supports error state with role="alert", aria-invalid, and invalid class', () => {
		const result = render(Slider, {
			props: {
				id: 'error-slider',
				label: 'Gain',
				helper: 'Ignored helper',
				error: 'Gain too high'
			}
		});

		expect(result.body).toContain('invalid');
		expect(result.body).toContain('aria-invalid="true"');
		expect(result.body).toContain('role="alert"');
		expect(result.body).toContain('id="error-slider-error"');
		expect(result.body).toContain('aria-describedby="error-slider-error"');
		expect(result.body).toContain('Gain too high');
		expect(result.body).not.toContain('Ignored helper');
	});

	it('applies size presets (sm, md, lg)', () => {
		for (const size of ['sm', 'md', 'lg'] as const) {
			const result = render(Slider, {
				props: { size, label: `Size ${size}` }
			});
			expect(result.body).toContain(`slider-root ${size}`);
			expect(result.body).toContain(`slider-control ${size}`);
		}
	});

	it('supports disabled state and block toggle', () => {
		const result = render(Slider, {
			props: {
				disabled: true,
				block: false,
				label: 'Locked'
			}
		});

		expect(result.body).toContain('disabled');
		expect(result.body).toContain('disabled=""');
		expect(result.body).not.toContain('slider-root md block');
	});

	it('clamps ratio safely when value is outside bounds or min equals max', () => {
		const above = render(Slider, {
			props: { value: 150, min: 0, max: 100 }
		});
		expect(above.body).toContain('--slider-ratio: 1;');
		expect(above.body).toContain('aria-valuenow="100"');

		const equal = render(Slider, {
			props: { value: 10, min: 10, max: 10 }
		});
		expect(equal.body).toContain('--slider-ratio: 0;');
	});

	it('forwards native attributes via restProps', () => {
		const result = render(Slider, {
			props: {
				name: 'master-volume',
				'aria-label': 'Master Volume',
				'data-testid': 'slider-test'
			}
		});

		expect(result.body).toContain('name="master-volume"');
		expect(result.body).toContain('aria-label="Master Volume"');
		expect(result.body).toContain('data-testid="slider-test"');
	});

	it('keeps default control height when trackPadding is omitted and applies token padding when set', () => {
		const defaultSlider = render(Slider, {
			props: { value: 50 }
		});
		expect(defaultSlider.body).not.toContain('custom-padding');
		expect(defaultSlider.body).not.toContain('--slider-pt:');

		const singlePadding = render(Slider, {
			props: { value: 50, trackPadding: 'xs' }
		});
		expect(singlePadding.body).toContain('custom-padding');
		expect(singlePadding.body).toContain('--slider-pt: var(--space-xs);');
		expect(singlePadding.body).toContain('--slider-pb: var(--space-xs);');

		const tuplePadding = render(Slider, {
			props: { value: 50, trackPadding: ['none', 'sm'] }
		});
		expect(tuplePadding.body).toContain('custom-padding');
		expect(tuplePadding.body).toContain('--slider-pt: var(--space-none);');
		expect(tuplePadding.body).toContain('--slider-pb: var(--space-sm);');
	});

	it('defaults to variant="default" and applies accent class for variant="accent"', () => {
		const defaultVariant = render(Slider, {
			props: { value: 50, label: 'Default' }
		});
		expect(defaultVariant.body).toContain('slider-root md default');

		const accentVariant = render(Slider, {
			props: { value: 50, variant: 'accent', label: 'Accent' }
		});
		expect(accentVariant.body).toContain('slider-root md accent');
		expect(accentVariant.body).toContain('track-border');
		expect(accentVariant.body).toContain('class="fill');
		expect(accentVariant.body).not.toMatch(/class="[^"]*\bfill\b[^"]*\bempty\b/);
		expect(accentVariant.body).not.toMatch(/class="[^"]*\bfill\b[^"]*\bfull\b/);

		const zeroAccent = render(Slider, {
			props: { value: 0, min: 0, max: 100, variant: 'accent', label: 'Zero' }
		});
		expect(zeroAccent.body).toMatch(/class="[^"]*\bfill\b[^"]*\bempty\b/);

		const fullAccent = render(Slider, {
			props: { value: 100, min: 0, max: 100, variant: 'accent', label: 'Full' }
		});
		expect(fullAccent.body).toMatch(/class="[^"]*\bfill\b[^"]*\bfull\b/);

		const invalidAccent = render(Slider, {
			props: { value: 50, variant: 'accent', size: 'lg', error: 'Out of range' }
		});
		expect(invalidAccent.body).toContain('slider-root lg accent');
		expect(invalidAccent.body).toContain('invalid');
	});
});
