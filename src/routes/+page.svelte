<script>
    import Mods from '$lib/Mods.svelte';
</script>

<section class="hero">
    <div class="sky" aria-hidden="true">
        <div class="sun"></div>
        <div class="hills"></div>
        <div class="snow">
            {#each [1, 2, 3, 4, 5, 6, 7] as tree}
                <i class="pine"></i>
            {/each}
        </div>
    </div>
    <div class="wrap">
        <h1>Horizons <span>Modding</span></h1>
        <p>Breaking Minecraft since 2020.</p>
        <div class="actions">
            <a href="/downloads">
                Browse Mods
            </a>
            <a href="/wiki">
                Read Wiki
            </a>
        </div>
    </div>
</section>
<section class="wrap featured">
    <h2>Our Mods</h2>
    <Mods />
</section>
