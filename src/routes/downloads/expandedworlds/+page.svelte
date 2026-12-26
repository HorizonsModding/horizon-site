<script>
    import { onMount } from 'svelte';

    onMount(() => {
        location.replace('/legacy/expandedworlds' + location.search + location.hash);
    });
</script>

<svelte:head>
    <meta name="robots" content="noindex" />
    <noscript><meta http-equiv="refresh" content="0;url=/legacy/expandedworlds" /></noscript>
</svelte:head>

<a href="/legacy/expandedworlds">World Expansion has moved to Legacy Support.</a>
