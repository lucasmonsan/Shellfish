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
	<line x1="2" x2="22" y1="12" y2="12" />
	<line x1="12" x2="12" y1="2" y2="22" />
	<path d="m20 16-4-4 4-4" />
	<path d="m4 8 4 4-4 4" />
	<path d="m16 4-4 4-4-4" />
	<path d="m8 20 4-4 4 4" />
</svg>

<style>
	svg {
		flex-shrink: 0;
	}
</style>
