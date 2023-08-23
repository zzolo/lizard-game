<script>
	import { onMount } from 'svelte';
	import { initializeGame } from './game';

	let height;
	let width;
	let gameElement;

	onMount(() => {
		initializeGame(width, height, gameElement);
	});
</script>

<div
	class="game-container"
	bind:offsetWidth={width}
	bind:offsetHeight={height}
	bind:this={gameElement}
/>

<style>
	.game-container {
		position: absolute;
		top: 0;
		right: 0;
		left: 0;
		bottom: 0;
	}
</style>
