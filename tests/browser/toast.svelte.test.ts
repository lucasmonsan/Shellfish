import { afterEach, describe, expect, it, vi } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import { ToastContainer, toast } from '$lib/index.js';

describe('Toast actions', () => {
	afterEach(() => toast.clear());

	function showSaveError() {
		const retry = vi.fn();
		const download = vi.fn();
		render(ToastContainer);
		toast.error('Erro ao salvar. Se não der certo, baixe uma cópia para não perder nada.', {
			duration: 0,
			actions: [
				{ label: 'Tentar de novo', onClick: retry },
				{ label: 'Baixar cópia', onClick: download, keepOpen: true }
			]
		});
		return {
			retry,
			download,
			message: page.getByText('Erro ao salvar'),
			retryButton: page.getByRole('button', { name: 'Tentar de novo' }),
			downloadButton: page.getByRole('button', { name: 'Baixar cópia' })
		};
	}

	for (const [device, width, height] of [
		['desktop', 1280, 800],
		['mobile', 375, 812],
		['small mobile', 320, 640]
	] as const) {
		it(`shows two actions side by side below the message on ${device}`, async () => {
			await page.viewport(width, height);
			const { message, retryButton, downloadButton } = showSaveError();
			await expect.element(downloadButton).toBeVisible();
			await Promise.all(document.getAnimations().map((animation) => animation.finished));

			const text = message.element().getBoundingClientRect();
			const first = retryButton.element().getBoundingClientRect();
			const second = downloadButton.element().getBoundingClientRect();
			expect(first.top).toBeGreaterThanOrEqual(text.bottom);
			expect(second.top).toBe(first.top);
			expect(second.left).toBeGreaterThanOrEqual(first.right);

			const card = document.querySelector('.toast')?.getBoundingClientRect();
			expect(card?.left).toBeGreaterThanOrEqual(0);
			expect(card?.right).toBeLessThanOrEqual(width);
		});
	}

	it('runs only the chosen action and dismisses the toast once', async () => {
		const { retry, download, retryButton } = showSaveError();
		await expect.element(retryButton).toBeVisible();
		const button = retryButton.element() as HTMLButtonElement;
		button.click();
		button.click();
		expect(retry).toHaveBeenCalledTimes(1);
		expect(download).not.toHaveBeenCalled();
		await expect.poll(() => toast.items.length).toBe(0);
	});

	it('keeps the toast on screen after an action marked keepOpen', async () => {
		const { download, downloadButton, retryButton } = showSaveError();
		await downloadButton.click();
		await new Promise((resolve) => setTimeout(resolve, 300));
		expect(download).toHaveBeenCalledTimes(1);
		await expect.element(retryButton).toBeVisible();
	});

	it('still supports a single action', async () => {
		const undo = vi.fn();
		render(ToastContainer);
		toast.info('Item excluído', { duration: 0, action: { label: 'Desfazer', onClick: undo } });
		await page.getByRole('button', { name: 'Desfazer' }).click();
		expect(undo).toHaveBeenCalledTimes(1);
		await expect.poll(() => toast.items.length).toBe(0);
	});
});
