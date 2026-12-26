<script>
    import DownloadPicker from '$lib/DownloadPicker.svelte';

    const versions = {
        "1.17 (Fabric)": [
            { label: "v1.1.0_01 (latest)", latest: true, href: "https://cdn.modrinth.com/data/fAy8Ci47/versions/I8m7OW12/zetaforged-1.1.0_01.jar" },
        ],
    };
</script>

<h1>SolTweaks (ZetaForged)</h1>
<p>ZetaForged is a multi-functional utility mod for fabric 1.17 that does a lot of things, which include offsetting noise scale on individual X/Z axis as well as accessing a new dimension known as the Lush Nether.</p>
<p>Version 1 of the mod is currently publicly available, with a planned v2 rewrite's development starting soon.</p>
<h2>Downloads</h2>
<DownloadPicker {versions} />
<p>Requires <a href="https://cdn.modrinth.com/data/P7dR8mSH/versions/0.46.1%2B1.17/fabric-api-0.46.1%2B1.17.jar">Fabric API</a>.</p>
