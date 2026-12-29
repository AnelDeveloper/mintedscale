# MintedScale website

Last reviewed: 2026-12-29

## What this is
- Marketing site and booking form for MintedScale (Anel Kujović, Aldin Lačević).
- Production: https://www.mintedscale.com. The apex redirects to `www`, `/` to `/en` or `/bs`.
- Repo `AnelDeveloper/mintedscale`, main branch `main`. The repo is PUBLIC.
- Next.js 15 App Router, React 19, TypeScript, plain CSS in `src/app/globals.css`. No other runtime dependencies.

## Layout
- `src/app/[locale]/`: the page, metadata and structured data. `src/middleware.ts` picks the language.
- `src/lib/config.ts`: facts, links, clients, team, media. Never language.
- `src/lib/i18n/{en,bs}.ts`: all copy. `en.ts` defines the type, so a key missing in `bs.ts` fails the typecheck.
- `src/lib/validation.ts`: one validator shared by the form and `api/apply`.
- `src/lib/{slots,google-calendar,email,email-templates}.ts`: booking and mail.
- `src/lib/demo-cues.ts`: timings of the overlays on the demo videos; re-time them if a video is re-cut.
- `design/og/`: source of the share cards in `public/og-*.jpg`.

## Commands
- `npm run dev`, `npm run typecheck`, `npm run build`.
- There is no test suite, and `npm run lint` has no ESLint config behind it.
- Everything runs without env vars: mail is then logged to the console (on Vercel the form refuses messages instead). See `.env.example`.

## Workflow
- Work on a branch in its own worktree. A push to `main` deploys production on Vercel.
- Two Vercel projects (`mintedscale`, `mintedscale-4dtf`) deploy from this repo.
- Push, merge and deploy only with Anel's OK.

## Rules and gotchas
- NEVER publish a number, result, testimonial or team size that is not true. Label examples as examples.
- NEVER commit secrets or client data: the repo is public.
- The form's `company` field is a honeypot. Anything in it drops the lead silently, so never reuse the name.
- The numbers in `results` come from a dated screenshot in `public/results`. Update image, figures and date together.
- Add every text to both `en.ts` and `bs.ts`. Bosnian is ijekavica.
- After changing a share card, raise `seo.ogVersion` in `config.ts`, or apps keep the old preview.
- The mail and calendar text is separate from the page copy; update it when the offer changes.

## Pointers
- `README.md`: mail, Google Calendar and studio-hours setup.
- `docs/superpowers/specs/`: design documents.
