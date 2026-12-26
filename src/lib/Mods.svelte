<script>
    import { mods } from './mods.js';
</script>

<div class="mods">
    {#each mods as mod}
        <a href={mod.path}>
            <div>
                <strong>{mod.title}</strong>
                <span>{mod.description}</span>
            </div>
        </a>
    {/each}
</div>
