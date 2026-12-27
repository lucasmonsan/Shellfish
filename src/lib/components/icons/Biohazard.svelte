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
	<circle cx="12" cy="12" r="2" />
	<path d="M12 10V4" />
	<path d="M10.27 13 5 16" />
	<path d="M13.73 13 19 16" />
	<circle cx="12" cy="5.5" r="2.5" />
	<circle cx="6.5" cy="15.5" r="2.5" />
	<circle cx="17.5" cy="15.5" r="2.5" />
</svg>

<style>
	svg {
		flex-shrink: 0;
	}
</style>
