<script>
	import '../styles/reset.css';
	import '../styles/app.css';
</script>

<div class="stage">
	<header />
	<main><slot /></main>
	<footer />
</div>

<style>
	.stage {
		position: relative;
		height: 100vh;
	}

	main {
		height: 100vh;
	}
</style>
