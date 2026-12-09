# Cloudflare Workers migration

Base: develop. Keep main and both existing Vercel deployments unchanged until rollout approval.

## Initial compatibility check

From the migration branch with Node and npm installed:

```sh
npm ci
npx vinext check
```

Review the compatibility report, then run `npx vinext init` and select Cloudflare Workers. Inspect generated changes and commit the lockfile. Preserve existing Next.js scripts for rollback. Follow https://developers.cloudflare.com/workers/static-assets/migration-guides/vercel-to-workers/nextjs/ for the generated configuration and deployment commands. Use a separate Worker named `slk-auto-migration` for initial tests. Do not attach custom domains yet.

## Runtime changes

- Audit `app/api/quote/route.ts`: live and demo-live email modes currently depend on VERCEL_ENV. Preserve fail-closed behavior and exact hostname checks, introduce explicit deployment environment configuration, and leave live email disabled on temporary deployments.
- Preserve Turnstile Siteverify, action and hostname checks, request size limits, and Resend idempotency keys.
- Add native Workers rate-limit binding for quote POST requests; use trusted Cloudflare client IP, return 429 on rejection, and document per-location semantics. Tune limits after testing. No database required.
- Keep site variant and public Turnstile key build/runtime handling consistent with the current UI. Keep Resend and Turnstile secrets server-only. Never commit credentials.

## Verification and rollout

1. Build, lint, typecheck and exercise the Worker locally.
2. Deploy an isolated workers.dev preview; email disabled by default. Use fictional requests and dedicated test credentials for integration tests.
3. Verify mobile layout, valid/invalid/replayed challenges, oversized requests, rate limiting, idempotency and both test emails.
4. Confirm Cloudflare DNS zone ownership/access and record current DNS and Vercel rollback settings before any cutover. The connected account did not expose the slkautorepair.com zone at initial inspection.
5. Wire develop to demo Worker and main to production Worker with separate secrets and environment settings. Move demo first; obtain approval before moving production. Retain Vercel for rollback until verified.

No live DNS, hosting, or credentials changed during initial setup.
