<script lang="ts">
	import type { IconProps } from '../../types/icons.js';

	let {
		size = 20,
		color = 'currentColor',
		strokeWidth = 2,
		class: className = '',
		ariaLabel,
		...restProps
	}: IconProps = $props();
</script>

<svg
	xmlns="http://www.w3.org/2000/svg"
	width={size}
	height={size}
	viewBox="0 0 24 24"
	fill="none"
	stroke={color}
	stroke-width={strokeWidth}
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden={!ariaLabel}
	aria-label={ariaLabel}
	role={ariaLabel ? 'img' : 'presentation'}
	class={className}
	{...restProps}
>
	<rect width="8" height="12" x="8" y="8" rx="4" />
	<path d="m8 2 1.88 1.88" />
	<path d="M14.12 3.88 16 2" />
	<path d="M2 13h6" />
	<path d="M16 13h6" />
	<path d="M4 8l4 2" />
	<path d="M20 8l-4 2" />
	<path d="M4 18l4-2" />
	<path d="M20 18l-4-2" />
</svg>

<style>
	svg {
		flex-shrink: 0;
	}
</style>
