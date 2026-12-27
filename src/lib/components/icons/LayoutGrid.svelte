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
	<rect width="7" height="7" x="3" y="3" rx="1" />
	<rect width="7" height="7" x="14" y="3" rx="1" />
	<rect width="7" height="7" x="14" y="14" rx="1" />
	<rect width="7" height="7" x="3" y="14" rx="1" />
</svg>

<style>
	svg {
		flex-shrink: 0;
	}
</style>
