# Deployment, DNS, Analytics & Search Indexing Runbook

This runbook covers deploying `mdazlaanzubair.com` on Cloudflare Workers (Free Tier), enabling the contact form function, clearing historical search indexing conflicts, and retiring `letinix.com` cleanly.

## 1. Cloudflare Workers Build Configuration

The site is a static export in `out/`, served by a Cloudflare Worker. `wrangler.jsonc` holds the config and `worker/index.ts` answers `POST /api/contact`.

In the Worker's **Settings -> Builds**:

- **Production branch:** `main`
- **Build command:** `npm run build` *(automatically executes `prebuild`: `tsx scripts/sync-assets.ts && tsx scripts/build-resumes.ts`)*
- **Deploy command:** `npx wrangler deploy`
- **Root directory:** leave empty (`out/` does not exist until the build runs)

### Required Environment Variables & Secrets

Cloudflare keeps two separate lists. The `NEXT_PUBLIC_` variables go in **Settings -> Builds -> Build variables and secrets**, because they are baked into the pages. `NEXT_PUBLIC_SITE_URL`, `TURNSTILE_SECRET_KEY` and all `RESEND_` variables go in **Settings -> Variables and secrets**, because the contact form reads them while running.

| Variable | Type | Value / Purpose |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Plaintext | `https://mdazlaanzubair.com` |
| `NEXT_PUBLIC_GA_ID` | Plaintext | Existing GA4 Measurement ID (`G-...`) |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Plaintext | Cloudflare Turnstile site key (set both Turnstile variables or neither) |
| `TURNSTILE_SECRET_KEY` | Encrypted Secret | Cloudflare Turnstile server verification secret |
| `RESEND_API_KEY` | Encrypted Secret | Resend API key for `mdazlaanzubair.com` sending domain |
| `RESEND_FROM_NAME` | Plaintext | Sender name shown in the inbox (e.g., `Azlaan Website`) |
| `RESEND_FROM_EMAIL` | Plaintext | Verified sender address (e.g., `portfolio@mail.mdazlaanzubair.com`) |
| `RESEND_TO_EMAIL` | Plaintext | Inbox that receives inquiries; also shown to visitors if sending fails |

### Contact form

`lib/contact.ts` holds the validation and Resend call. Cloudflare serves it through `worker/index.ts`; `next dev` and Vercel serve it through `app/api/contact/route.server.ts`, which reads the same variables. Locally, put them in `.env.local`. All four `RESEND_` variables and `NEXT_PUBLIC_SITE_URL` are required: if one is missing, the form returns an error and the server log names it.

The sender must be on `mail.mdazlaanzubair.com`, the subdomain set up in Resend. Resend rejects any other domain until it is verified there, and the API key must belong to the same Resend team as the domain.

## 2. Hostinger -> Cloudflare DNS Cutover

1. Add `mdazlaanzubair.com` to Cloudflare (Free Plan) and copy the two assigned Cloudflare nameservers.
2. Update nameservers in Hostinger to Cloudflare and wait for DNS propagation.
3. Attach `mdazlaanzubair.com` as a custom domain on the Worker (**Domains**), plus a Cloudflare Redirect Rule sending `www.mdazlaanzubair.com/*` (`301`) -> `https://mdazlaanzubair.com/$1`.
4. Enable in Cloudflare Dashboard (all Free Tier):
   - **SSL/TLS:** Full (strict) + **Always Use HTTPS**
   - **Speed -> Optimization:** Brotli + HTTP/3 (with QUIC)
   - **Analytics & Logs:** Cloudflare Web Analytics
   - **Caching -> Configuration:** **Crawler Hints** (enables IndexNow notifications for Bing/Yandex)

## 3. Existing Google Search Console & Bing Webmaster Tools

Do **not** create new properties. Use the existing verified properties (`public/BingSiteAuth.xml` is preserved).

1. Submit `https://mdazlaanzubair.com/sitemap.xml` in both Google Search Console and Bing Webmaster Tools.
2. Run **URL Inspection -> Request Indexing** on:
   - `https://mdazlaanzubair.com/`
   - `https://mdazlaanzubair.com/work`
   - `https://mdazlaanzubair.com/research` *(clears legacy `/research -> /work` redirect history)*
   - `https://mdazlaanzubair.com/writing` *(clears legacy `/writing/* -> letinix.com` redirect history)*
   - `https://mdazlaanzubair.com/about`
   - `https://mdazlaanzubair.com/work-with-me`

## 4. Retiring `letinix.com` (Separate Cloudflare Rules on `letinix.com`)

Configure the following rules directly on the `letinix.com` Cloudflare zone:

### Exact `301 Permanent Redirects` for the 5 Migrated Articles

| Old `letinix.com` Path | New Canonical Destination (`301`) |
| :--- | :--- |
| `/articles/build/how-to-structure-system-prompts-for-production-llm-applications` | `https://mdazlaanzubair.com/writing/ai-evaluation/how-to-structure-system-prompts-for-production-llm-applications` |
| `/articles/compare/best-value-local-ai-hardware-models` | `https://mdazlaanzubair.com/writing/ai-evaluation/best-value-local-ai-hardware-models` |
| `/articles/build/llm-input-output-token-pricing` | `https://mdazlaanzubair.com/writing/ai-evaluation/llm-input-output-token-pricing` |
| `/articles/build/github-actions-scheduled-workflows` | `https://mdazlaanzubair.com/writing/product-frontend/github-actions-scheduled-workflows` |
| `/articles/build/why-token-counts-differ-from-word-counts` | `https://mdazlaanzubair.com/writing/ai-evaluation/why-token-counts-differ-from-word-counts` |

### `410 Gone` for Retired Unmigrated Pages

Return HTTP **`410 Gone`** (via a tiny Cloudflare Worker route or Pages `_redirects` on `letinix.com`) for `/tools/*`, `/resources/*`, and all unmigrated `/articles/*` routes so Google and Bing cleanly remove retired URLs without Soft-404 crawl noise.
