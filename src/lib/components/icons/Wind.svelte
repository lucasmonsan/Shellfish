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
	<path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2" />
	<path d="M9.6 4.6A2 2 0 1 1 11 8H2" />
	<path d="M12.6 19.4A2 2 0 1 0 14 16H2" />
</svg>

<style>
	svg {
		flex-shrink: 0;
	}
</style>
