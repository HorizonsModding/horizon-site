<script>
    import DownloadPicker from '$lib/DownloadPicker.svelte';
    import { worldgen, bigInteger } from './versions.js';
</script>

<a class="legacy" href="/legacy">Legacy support only</a>
<h1>World Expansion</h1>
<p>These archived mods expand Minecraft Java Edition beyond the 32-bit coordinate limit. Development has stopped. Use these builds for existing installations.</p>
<p><a href="/wiki">Installation guide</a> · <a href="#biginteger">BigInteger downloads</a></p>

<h2>64-bit Worldgen</h2>
<DownloadPicker versions={worldgen} let:minecraft>
    {#if minecraft === 'Infdev 20100327'}
        <p class="note">Note from SolDev: This mods is in ALPHA and is likely very buggy. I don't even recall if I ever added proper 64bit worldgen to this mod but I'm uploading it regardless. This mod is also unsupported, as in it won't get any bugfixes for the time being.</p>
    {:else if minecraft === 'Alpha v1.0.1_01'}
        <p class="note">
            Note from SolDev: Some of these files were solely uploaded in a Discord server that no longer has any affiliation to Horizons Modding Inc. If you have any of these missing versions, please send them in the <a href="/discord">new official Discord server</a> for us to upload them, as I kinda forgot to backup these files and lost the source code.
        </p>
    {:else if minecraft === '1.8'}
        <p class="note">Note from author: Very buggy, has log spam which can rapidly decrease FPS and can cause disk usage to rise drastically, has a bug at 2^35 which causes stripes of chunks to not load every power of 2, Chunk overwrite limit causes chunk and entity relocation spam, highly unstable. Player will be affected.</p>
        <ul>
            <li>v2 - Most issues are fixed, log spam is fixed</li>
            <li>v3 - Fixes 2^35 bug, Slowfalling still exists (due to server thread becoming overloaded)</li>
        </ul>
    {:else if minecraft === 'mclong 1.19.2-1.20.1'}
        <p class="note">No installer is distributed. Run <code>gradlew setup mclong_client</code> with JDK 17.</p>
    {/if}
</DownloadPicker>

<h2 id="biginteger">Unlimited Worldgen (BigInteger mods)</h2>
<DownloadPicker versions={bigInteger} />

<p>Please <a href="/discord">contact us on Discord</a> if we do not have permission to distribute a mod in this archive.</p>
