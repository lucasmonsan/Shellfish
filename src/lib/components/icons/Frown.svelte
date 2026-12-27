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
	<circle cx="12" cy="12" r="10" />
	<path d="M16 16s-1.5-2-4-2-4 2-4 2" />
	<line x1="9" x2="9.01" y1="9" y2="9" />
	<line x1="15" x2="15.01" y1="9" y2="9" />
</svg>

<style>
	svg {
		flex-shrink: 0;
	}
</style>
