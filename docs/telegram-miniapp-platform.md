# GGI Solutions — Telegram Mini App Platform

**Status:** Development prototype on `feature/telegram-miniapp-platform`. Not launched to customers.

## Objective
Deliver organization-branded Telegram experiences without requiring a purchased domain for every customer. A shared Next.js application hosted on a Vercel HTTPS `.vercel.app` URL powers the Mini App. Telegram channels distribute updates, bots provide entry points, and Mini Apps provide interactive interfaces.

## Existing assets audited
- `Pastorreno/ggi-app-starter`: reusable Next.js 16 / React 19 / Supabase starter, retained.
- `Pastorreno/leadership-pipeline-telegram`: separate Next.js 14 app with `@twa-dev/sdk` and existing Vercel project; not altered.
- Existing Telegram app uses `initDataUnsafe.user` for UI display; **do not use it as server authentication**.

## Initial deliverable
- `src/app/telegram-demo/page.tsx`: responsive, browser-testable Mini App preview.
- Three switchable organization templates: church, business, nonprofit.
- Telegram WebApp `ready()` and `expand()` hooks when opened inside Telegram.
- Accessible template controls and explicit demo-only actions.
- No sensitive integration or production credential required.

## Target architecture
1. Single Next.js 16 codebase, one public Vercel HTTPS deployment.
2. Multi-tenant data: organizations, tenant_users, roles, pages, blocks, announcements, membership, service_requests, audit_logs.
3. Each tenant has a bot and channel; an organization-scoped Mini App launch link carries a tenant selector. Never trust a selector for authorization.
4. Server validates Telegram `initData` signature, issue time and bot identity. Bind verified Telegram user and tenant membership before accessing protected data.
5. Supabase Postgres with tenant-scoped RLS. Service-role key is server only. Separate public vs staff resources.
6. Bot webhook verifies Telegram's secret header; rate limits, idempotency and audit logs protect mutation endpoints.
7. Onboarding: create tenant → verify operator → configure bot in @BotFather → register HTTPS Mini App URL → assign channel permissions explicitly → test user launch → approve go-live.
8. Central admin controls branding, subscription, limits and support. Operators manage only their own organization.
9. For purchases involving digital goods inside Telegram, check Telegram Stars policies; external donations/physical services may follow different rules. Obtain payment compliance review before enabling payments.
10. Enforce privacy policies, records retention, accessibility, backups, export/offboarding and incident response.

## Channel vs Bot vs Mini App
- Channel: broadcast communications.
- Bot: interactive messaging, commands and launch entry point.
- Mini App: Next.js-based interactive interface rendered in Telegram.
- Vercel hosts HTTPS content; GitHub hosts source; neither is a substitute for Telegram's bot setup.

## Known limits
- Telegram account is generally required to use the native experience.
- Browser preview does not authenticate users.
- Native push is through Telegram bot messages subject to consent/Telegram limitations, not generic Web Push.
- A custom domain is optional; hosting, database and usage are not necessarily free.
- Publishing a bot, channel, or live tenant requires credentials and explicit configuration.

## Release checklist
- [x] Confirm architecture against Telegram official Mini Apps documentation.
- [x] Verify the existing GitHub repositories and Vercel project.
- [x] Add demo page on isolated feature branch.
- [ ] Test Next.js build and browser rendering.
- [ ] Create preview deployment.
- [ ] Implement signed launch verification and authorization.
- [ ] Implement multi-tenant database and content editor.
- [ ] Configure sample bot and channel via @BotFather.
- [ ] Test live Telegram iOS and Android.
- [ ] Conduct security review before any customer launch.

## Official references
- https://core.telegram.org/bots/webapps
- https://core.telegram.org/bots/features
- https://core.telegram.org/api/business
- https://vercel.com/docs/git

## Business framing
Sell setup, white-label customization, monthly software licensing and optional automation/content management. Quote pricing after validating unit economics; no custom domains required for basic launch.
