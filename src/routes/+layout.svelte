<script>
    import { page } from '$app/stores';
    import { mods } from '$lib/mods';

    const logo = '/logo.png';
    const site = 'Horizons Modding';
    const pages = {
        '/': ['Home', 'Breaking Minecraft since 2020. Explore mods, downloads and installation guides from Horizons Modding.'],
        '/downloads': ['Mods', 'Browse Minecraft Java Edition mods from Horizons Modding.'],
        '/wiki': ['Wiki', 'How to install Minecraft jar mods with MultiMC, the official launcher and PojavLauncher.'],
        '/legacy': ['Legacy Support', 'Find archived Minecraft mods for existing installations.'],
        '/legacy/expandedworlds': ['World Expansion | Legacy Support', 'Archived 64-bit and BigInteger world generation mods. Development has stopped.'],
        '/discord': ['Discord', 'Join the Horizons Modding community on Discord.'],
        ...Object.fromEntries(mods.map(mod => [mod.path, [mod.title, mod.description]]))
    };
    const links = [['/', 'Home'], ['/downloads', 'Mods'], ['/wiki', 'Wiki'], ['/legacy', 'Legacy Support']];
    const image = new URL(logo, "https://solcraft.dev").href;
    const alt = "Horizons Modding logo showing snowy hills on a winter morning";

    function toggleTheme() {
        const root = document.documentElement;
        root.dataset.theme = root.dataset.theme === 'night' ? 'day' : 'night';
        try {
            localStorage.setItem('theme', root.dataset.theme);
        } catch {
            // The current page still switches when storage is disabled.
        }
    }
    $: path = $page.url.pathname;
    $: canonicalPath = path === '/downloads/expandedworlds' ? '/legacy/expandedworlds' : path;
    $: [name, description] = pages[canonicalPath] ?? ['Page not found', site];
    $: title = name === 'Home' ? site : name + ' | ' + site;
    $: url = 'https://solcraft.dev' + canonicalPath;
</script>

<svelte:head>
    <title>{title}</title>
    <link rel="icon" href={logo} type="image/png" />
    <link rel="canonical" href={url} />
    <meta name="description" content={description} />
    <meta property="og:site_name" content={site} />
    <meta property="og:type" content="website" />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={url} />
    <meta property="og:image" content={image} />
    <meta property="og:image:width" content="480" />
    <meta property="og:image:height" content="480" />
    <meta property="og:image:alt" content={alt} />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={image} />
    <meta name="twitter:image:alt" content={alt} />
</svelte:head>

<header>
    <nav class="wrap" aria-label="Main">
        <a class="brand" href="/"><img src={logo} alt="Snowy hills on a winter morning" width="60" height="60" />{site}</a>
        <div class="links">
            {#each links as [href, label]}
                <a {href} aria-current={path === href ? 'page' : path.startsWith(href + '/') ? 'location' : undefined}>{label}</a>
            {/each}
        </div>
        <div class="tools">
            <a class="discord" href="https://discord.gg/VjnuBAwdNZ">Discord</a>
            <button class="theme-toggle" type="button" on:click={toggleTheme}>
                <span class="to-night" title="Switch to night mode">Switch to night mode</span>
                <span class="to-day" title="Switch to day mode">Switch to day mode</span>
            </button>
        </div>
    </nav>
</header>
<main class:article={path !== '/'}><slot /></main>
