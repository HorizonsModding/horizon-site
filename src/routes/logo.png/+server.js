import { readFile } from 'node:fs/promises';

// Publish the root artwork at a stable URL for the header and share previews.
export const prerender = true;

export async function GET() {
    return new Response(await readFile('logo.png'), {
        headers: { 'Content-Type': 'image/png' }
    });
}
