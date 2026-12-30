import '$lib/styles/index.css';
import { describe, it, expect } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { page, userEvent } from 'vitest/browser';
import Tags from '$lib/components/forms/Tags.svelte';
import ModalWithTagsFixture from './ModalWithTagsFixture.svelte';

describe('Tags Interactive Browser Component Test', () => {
	it('adds a tag on typing and pressing Enter', async () => {
		render(Tags, {
			props: {
				tags: ['HTML', 'CSS']
			}
		});

		await expect.element(page.getByText('HTML')).toBeVisible();
		await expect.element(page.getByText('CSS')).toBeVisible();

		const input = page.getByRole('textbox');
		await input.fill('JavaScript');
		await userEvent.keyboard('{Enter}');

		await expect.element(page.getByText('JavaScript')).toBeVisible();
	});

	it('removes tag on clicking remove button', async () => {
		render(Tags, {
			props: {
				tags: ['TypeScript', 'Rust']
			}
		});

		const tsTag = page.getByText('TypeScript');
		await expect.element(tsTag).toBeVisible();

		// Clica no botão de remover do primeiro chip
		const removeBtn = page.getByRole('button', { name: 'Remover' }).first();
		await removeBtn.click();

		await expect.element(tsTag).not.toBeInTheDocument();
		await expect.element(page.getByText('Rust')).toBeVisible();
	});
});

describe('Tags with options', () => {
	const options = [
		{ value: 'acao', label: 'Ação' },
		{ value: 'drama', label: 'Drama' },
		{ value: 'off', label: 'Indisponível', disabled: true }
	];

	it('filters ignoring accents and case and stores the value', async () => {
		let stored: string[] = [];
		render(Tags, { props: { options, ontagschange: (tags: string[]) => (stored = tags) } });
		const input = page.getByRole('combobox');
		await input.fill('ACA');
		await expect.element(page.getByRole('option', { name: 'Ação' })).toBeVisible();
		await expect.element(page.getByRole('option', { name: 'Drama' })).not.toBeInTheDocument();
		await userEvent.keyboard('{Enter}');
		expect(stored).toEqual(['acao']);
		await input.fill('');
		await expect.element(page.getByRole('option', { name: 'Ação' })).not.toBeInTheDocument();
		await expect.element(page.getByRole('option', { name: 'Drama' })).toBeVisible();
	});

	it('rejects free text unless allowCustom is set', async () => {
		let stored: string[] = [];
		render(Tags, { props: { options, ontagschange: (tags: string[]) => (stored = tags) } });
		await page.getByRole('combobox').fill('Comédia');
		await userEvent.keyboard('{Enter},');
		expect(stored).toEqual([]);
	});

	it('accepts free text with allowCustom', async () => {
		let stored: string[] = [];
		render(Tags, {
			props: {
				options,
				allowCustom: true,
				ontagschange: (tags: string[]) => (stored = tags)
			}
		});
		await page.getByRole('combobox').fill('Dram');
		await userEvent.keyboard('{Enter}');
		expect(stored).toEqual(['Dram']);
	});

	it('navigates with arrows, closes with Escape and removes with Backspace', async () => {
		let stored: string[] = [];
		render(Tags, { props: { options, ontagschange: (tags: string[]) => (stored = tags) } });
		const input = page.getByRole('combobox');
		await input.click();
		await expect.element(input).toHaveAttribute('aria-expanded', 'true');
		await userEvent.keyboard('{ArrowDown}{ArrowDown}{Enter}');
		expect(stored).toEqual(['drama']);
		await userEvent.keyboard('{Escape}');
		await expect.element(input).toHaveAttribute('aria-expanded', 'false');
		await userEvent.keyboard('{Backspace}');
		expect(stored).toEqual([]);
	});

	it('stays usable with a short message when everything is chosen', async () => {
		render(Tags, {
			props: { options: options.slice(0, 2), tags: ['acao', 'drama'] }
		});
		const input = page.getByRole('combobox');
		await expect.element(input).toBeEnabled();
		await input.click();
		await expect.element(page.getByRole('status')).toHaveTextContent('Tudo já foi escolhido');
	});

	it('closes only the list on Escape inside a modal', async () => {
		render(ModalWithTagsFixture);
		const input = page.getByRole('combobox');
		await input.click();
		const list = page.getByRole('listbox');
		await expect.element(list).toBeVisible();
		// A lista não é cortada pelo modal: o ponto central da última opção é a própria opção
		const last = page.getByRole('option').last().element();
		const rect = last.getBoundingClientRect();
		const hit = document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2);
		expect(last.contains(hit)).toBe(true);
		await userEvent.keyboard('{Escape}');
		await expect.element(input).toHaveAttribute('aria-expanded', 'false');
		await expect.element(page.getByRole('dialog')).toBeVisible();
	});
});
