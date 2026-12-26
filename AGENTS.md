# Horizons Modding

## Development

- Run `npm ci` to install locked dependencies and `npm run dev` for local development.
- Run `npm run build` before handing off changes. SvelteKit prerenders the site with adapter-static into the ignored `docs/` directory. Edit source files, never generated output.
- Use `npm run preview` to check the production build. GitHub Pages deploys from pushes to `master` via `.github/workflows/deploy.yml`.

## Site structure

- Keep routes in `src/routes` and shared components in `src/lib`. The root layout owns navigation and route-specific metadata. Keep canonical URLs and share images absolute on `https://solcraft.dev`.
- Update `src/lib/mods.js` for the current mod listings shared by Home and Mods. Keep `/downloads/worldborder-extensions` empty until content is requested.
- Use `src/lib/DownloadPicker.svelte` for versioned downloads. Keep author names in the build labels in `src/routes/legacy/expandedworlds/versions.js`. Use a single build with a `sides` object keyed by `Client` and `Server` for paired downloads. Omit both `href` and `sides` for lost builds.
- Keep retired builds under `/legacy` and out of the current listings. Preserve the redirect from `/downloads/expandedworlds` to `/legacy/expandedworlds`, including the `#biginteger` anchor. Preserve existing download URLs, filename case, credits and version notes.
- Shared styles live in `static/theme.css`. Use CSS and system fonts for the design. Prerender the root `logo.png` at `/logo.png` for the header, favicon and square social previews.

## Verification

Check narrow and wide layouts, keyboard navigation and direct page loads. Inspect generated HTML for titles, descriptions and social tags. After archive changes, verify local download links against `static/mods/` and test the old URL with its fragment.
