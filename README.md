# connorjones.ca

Connor Jones’s personal site and writing. The site uses static HTML, CSS, and JavaScript in `public/`. The TLS fingerprinting article keeps its original URL and includes a static example from the demo.

## Preview locally

Run `npx --yes serve public --listen 4173` from the repo root and open `http://localhost:4173`. The article is available at `/writing/tls-fingerprinting`.

## Deploy on Vercel

1. Import this repo as a new Vercel project. The checked-in configuration serves `public/` directly with clean URLs.
2. Check the generated Vercel URL, including a direct visit to `/writing/tls-fingerprinting`.
3. Add `connorjones.ca` to the new project. At the current DNS provider, use the exact apex record Vercel displays. Preserve the domain’s unrelated records, including email records. [Vercel custom domain guide](https://vercel.com/docs/domains/set-up-custom-domain)

## Connect Paranoia

1. Add `paranoia.connorjones.ca` to the **existing Paranoia Vercel project** and create the CNAME it displays.
2. In the Paranoia API deployment, set `FRONTEND_BASE_URL` to `https://paranoia.connorjones.ca`, with no trailing slash. The checked-in API accepts a single frontend origin for share creation and reveal, so coordinate this change with the frontend cutover. Test any unexpired links on the old hostname before retiring it, including whether their decryption key survives the redirect.
3. Update `PUBLIC_ORIGIN` in Paranoia’s `paranoia-frontend/lib/site.ts` and redeploy its frontend so canonical URLs and the sitemap use the new hostname. Keep `NEXT_PUBLIC_API_BASE_URL` pointed at the existing HTTPS API.
4. Use dummy data to verify that a share can be created and revealed once from the new hostname. Then update the Paranoia link in `public/index.html` to the new hostname.
