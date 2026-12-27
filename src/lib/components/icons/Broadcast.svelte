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
	<path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9" />
	<path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5" />
	<circle cx="12" cy="12" r="2" />
	<path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5" />
	<path d="M19.1 4.9C23 8.8 23 15.1 19.1 19" />
</svg>

<style>
	svg {
		flex-shrink: 0;
	}
</style>
