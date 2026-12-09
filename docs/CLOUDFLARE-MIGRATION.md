# Cloudflare Workers migration

Cloudflare Workers Static Assets serve scripts, styles, and images. vinext prerenders the home, services, and quote pages at build time and serves their HTML and React Server Component payloads from the asset binding. The quote form reads the requested service from the URL in the browser. The Worker runs `/api/quote` and allows approximately 10 submissions per minute per hostname and IP at each Cloudflare location. Turnstile verification and Resend's separate idempotency keys for owner and customer emails still apply.

## Local build

Use Node.js 24 LTS. The Cloudflare config loader fails under Node.js 22.18.0 for this dependency set.

```sh
npm ci
npm run lint
npx tsc --noEmit
npx vinext check
npm run build:vinext
npm run start:vinext
```

The Cloudflare production build defaults to `SLK_SITE_VARIANT=holding`. Preview builds and local development default to `full`. The holding variant redirects `/services` and `/quote` to `/` and disables quote intake. Set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` at build time to render the Turnstile widget. The existing `npm run dev` and `npm run build` scripts serve the Next.js rollback path.

## Deploy the Worker and its develop Preview

Use one Cloudflare Worker named `slk-auto`. Its primary deployment is built from `main`, and its named `develop` Preview is built from `develop`. Use the stable Preview URL printed by the deployment command to share the full site.

Enable a `workers.dev` subdomain on the intended Cloudflare account, then authenticate and deploy both environments:

```sh
npx cf auth login
npm run deploy:vinext -- --dry-run
npm run deploy:vinext
npm run preview:vinext -- --preview-name develop
```

For automatic builds, connect `mwkravchuk/slk-auto` under the Worker's build settings and select `main` as the production branch. If the dashboard shows **Set up Worker Previews**, complete that switch to use isolated branch previews. Set `NODE_VERSION` to `24.23.0` in both the Production and Previews Base build variables. Use `npm run deploy:vinext` as the deploy command and `npm run preview:vinext` as the Preview command. Leave the optional build command empty because both commands build before uploading. Cloudflare uses the branch name as the Preview name.

## Test quote delivery on develop

Mail starts disabled. To test delivery, deploy the `develop` Preview with `SLK_EMAIL_MODE=test`, a Turnstile site key at build time, and the `TURNSTILE_EXPECTED_HOSTNAME`, `SLK_QUOTE_FROM_EMAIL`, and `SLK_TEST_EMAIL` text values. Set `RESEND_API_KEY` and `TURNSTILE_SECRET_KEY` as secrets on that Preview. Both messages go to the test inbox. Keep `SLK_EMAIL_MODE=disabled` in the shared Preview build settings for branches that do not need email.

Before enabling production quote intake, run the [quote release checklist](QUOTE-RELEASE.md) and perform the custom-domain cutover. The full public site uses `SLK_SITE_VARIANT=full`, `SLK_DEPLOYMENT_ENV=production`, `SLK_EMAIL_MODE=live`, and matching Turnstile configuration for `www.slkautorepair.com`. The quote handler uses `VERCEL_ENV` on the Vercel path when `SLK_DEPLOYMENT_ENV` is unset.
