<script>
    export let versions;

    const games = Object.keys(versions);
    let minecraft = games.length === 1 ? games[0] : '';
    let build = versions[minecraft]?.find(entry => entry.latest) ?? null;
    let side = '';
    $: href = build?.sides ? build.sides[side] : build?.href;

    function resetBuild() {
        build = null;
        side = '';
    }
</script>

<div class="picker">
    <div class="version-fields">
        <label>
            Minecraft version
            <select bind:value={minecraft} on:change={resetBuild}>
                {#if games.length > 1}
                    <option value="">Choose Minecraft version</option>
                {/if}
                {#each games as version}
                    <option value={version}>{version}</option>
                {/each}
            </select>
        </label>
        <label>
            Mod version
            <select bind:value={build} disabled={!minecraft} on:change={() => side = ''}>
                <option value={null}>Choose mod version</option>
                {#each versions[minecraft] ?? [] as entry}
                    <option value={entry} disabled={!entry.href && !entry.sides}>{entry.label}</option>
                {/each}
            </select>
        </label>
        {#if build?.sides}
            <label>
                Client or server
                <select bind:value={side}>
                    <option value="">Choose a side</option>
                    {#each Object.keys(build.sides) as name}
                        <option value={name}>{name}</option>
                    {/each}
                </select>
            </label>
        {/if}
    </div>
    <slot {minecraft} {build} fallback={false} />
    <div aria-live="polite">
        {#if href}
            <a class="download" {href} download={href.startsWith('/mods/') ? '' : undefined}>
                {build.action ?? 'Download'} · {build.label}{side ? ' · ' + side : ''}
            </a>
        {/if}
    </div>
</div>

<noscript>
    {#each Object.entries(versions) as [version, entries]}
        <details>
            <summary>{version}</summary>
            <slot minecraft={version} build={null} fallback={true} />
            <ul>
                {#each entries as entry}
                    <li>
                        {#if entry.sides}
                            {entry.label}
                            <ul>
                                {#each Object.entries(entry.sides) as [name, url]}
                                    <li><a href={url}>{name}</a></li>
                                {/each}
                            </ul>
                        {:else if entry.href}
                            <a href={entry.href}>{entry.label}</a>
                        {:else}
                            {entry.label}
                        {/if}
                    </li>
                {/each}
            </ul>
        </details>
    {/each}
</noscript>
