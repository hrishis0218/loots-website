import type { APIRoute } from 'astro';
export const GET: APIRoute = () =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['', 'about/', 'research/', 'projects/', 'team/', 'facilities/', 'publications/', 'gallery/', 'contact/', 'accessibility/'].map((p) => `<url><loc>https://hrishis0218.github.io/loots-website/${p}</loc></url>`).join('')}</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
