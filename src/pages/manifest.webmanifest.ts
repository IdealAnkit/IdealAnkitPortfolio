import { link } from '../lib/url';
export const GET = () => new Response(JSON.stringify({
  name: 'Ankit Kumar, Software Developer & AI Engineer', short_name: 'Ankit Kumar', start_url: link('/'), scope: link('/'), display: 'browser',
  background_color: '#ffc629', theme_color: '#ffc629', lang: 'en-IN',
  icons: [{ src: link('/icon-192.png'), sizes: '192x192', type: 'image/png' }, { src: link('/icon-512.png'), sizes: '512x512', type: 'image/png' }, { src: link('/icon-512.png'), sizes: '512x512', type: 'image/png', purpose: 'maskable' }],
}, null, 2), { headers: { 'Content-Type': 'application/manifest+json' } });
