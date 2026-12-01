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
	<path d="m17 2 4 4-4 4" />
	<path d="M3 11v-1a4 4 0 0 1 4-4h14" />
	<path d="m7 22-4-4 4-4" />
	<path d="M21 13v1a4 4 0 0 1-4 4H3" />
	<path d="M11 10h1v4" />
</svg>

<style>
	svg {
		flex-shrink: 0;
	}
</style>
