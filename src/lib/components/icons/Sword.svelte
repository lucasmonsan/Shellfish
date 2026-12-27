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
	<polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5" />
	<line x1="13" x2="19" y1="19" y2="13" />
	<line x1="16" x2="20" y1="16" y2="20" />
	<line x1="19" x2="21" y1="21" y2="19" />
</svg>

<style>
	svg {
		flex-shrink: 0;
	}
</style>
