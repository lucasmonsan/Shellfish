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
	<circle cx="8" cy="8" r="6" />
	<path d="M18.09 10.37A6 6 0 1 1 10.34 18" />
	<path d="M7 6h1v4" />
	<path d="m16.71 13.88.7.71-2.82 2.82" />
</svg>

<style>
	svg {
		flex-shrink: 0;
	}
</style>
