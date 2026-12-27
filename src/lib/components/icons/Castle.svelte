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
	<path d="M22 20v-9H2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2Z" />
	<path d="M18 11V4H6v7" />
	<path d="M15 22v-4a3 3 0 0 0-6 0v4" />
	<path d="M2 11V9" />
	<path d="M22 11V9" />
	<path d="M6 4V2" />
	<path d="M12 4V2" />
	<path d="M18 4V2" />
</svg>

<style>
	svg {
		flex-shrink: 0;
	}
</style>
