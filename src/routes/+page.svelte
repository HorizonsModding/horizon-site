<script>
    import Mods from '$lib/Mods.svelte';
</script>

<section class="hero">
    <div class="sky" aria-hidden="true"><div class="sun"></div><div class="grid"></div></div>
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
