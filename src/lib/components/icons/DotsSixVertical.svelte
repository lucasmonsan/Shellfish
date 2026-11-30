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
	<circle cx="9" cy="5" r="1" />
	<circle cx="9" cy="12" r="1" />
	<circle cx="9" cy="19" r="1" />
	<circle cx="15" cy="5" r="1" />
	<circle cx="15" cy="12" r="1" />
	<circle cx="15" cy="19" r="1" />
</svg>

<style>
	svg {
		flex-shrink: 0;
	}
</style>
