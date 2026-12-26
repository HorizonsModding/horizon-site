<script>
    import DownloadPicker from '$lib/DownloadPicker.svelte';

    const versions = {
        "Beta 1.7.3": [
            { label: "v1 (Allam A)", href: "https://www.mediafire.com/file/r89fihej95a8ffx/FringeLands_b1_7_3.zip/file" },
            { label: "v2 (Allam A)", href: "https://www.mediafire.com/file/40bwlr5neb31guz/FringeLands_b1_7_3_v2.zip/file" },
            { label: "v3 (Allam A)", href: "https://www.mediafire.com/file/pwjja89mnfcrmnk/FringeLands_b1_7_3_v3.zip/file" },
            { label: "v4 (Allam A)", href: "https://www.mediafire.com/file/kqv7qzu6wvvemuw/FringeLands_b1_7_3_v4.zip/file" },
            { label: "v5 (Allam A)", latest: true, href: "https://www.mediafire.com/file/mtjt7r7sw2q6div/FringeLands_b1_7_3_v5.zip/file" },
        ],
    };
</script>

<h1>Allam A's Fringelands Mod</h1>
<p>The mod allows to scale noise on the X, Y and Z axes individually. There is also an offsetting feature which moves the map, along with other customization options.</p>
<h2>Downloads for b1.7.3 (Mediafire links)</h2>
<DownloadPicker {versions} let:build let:fallback>
    {#if fallback || build?.label === 'v5 (Allam A)'}
        <p class="note">Note from Allam A on v5: the Fartherer-est Lands option is disabled because when testing I realized that it would take much more work than I thought</p>
    {/if}
</DownloadPicker>
