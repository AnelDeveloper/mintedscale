# MintedScale

Marketing site and booking form for MintedScale: video and profiles, websites,
apps, custom software and AI. Next.js 15 (App Router), React 19, TypeScript, plain
CSS. No runtime dependencies beyond the framework: the Google Calendar and email
integrations are written against their HTTP APIs.

```bash
npm install
cp .env.example .env.local   # optional — the site runs without it
npm run dev
```

---

## The house rule

**Nothing on this page claims a result that has not happened.** Numbers carry their
source and date (see `src/components/results.tsx`), clients are real and named, and
examples are labelled as examples. If you add a number, be ready to prove it.

---

## Demo videos

`public/demo/` holds the two videos in "How we do it". The labels, brackets and
timeline drawn over them are timed by hand in `src/lib/demo-cues.ts`, in seconds of
the video. **Re-cut a video and its cues must be re-timed.**

Encode H.264 MP4 without sound and keep a poster next to each file.
`public/videos/` keeps the old intro film because links to it exist elsewhere; the
page no longer uses it.

---

## Lead system

Two routes into the studio, both handled by `POST /api/apply`:

- **Book a call** — picks a slot, writes it to Google Calendar, emails both sides.
- **Send a message** — emailed to you.

Both collect name, email, what the person needs, a short message and, optionally, a
company or profile link.
Validation is shared between the browser and the server (`src/lib/validation.ts`),
so inline errors always match what the API enforces.

Also included: honeypot spam trap, in-memory rate limit (6 submissions per IP per
10 minutes), server-side re-validation that a booked slot was actually offered,
and a 409 when someone takes a slot mid-form.

### Email

Set one key and it sends. With neither set, messages are logged to the server
console so you can see exactly what would have gone out. On Vercel, where nobody
reads that console, the form instead says the message was not sent and shows the email.

```bash
RESEND_API_KEY=re_...          # or SENDGRID_API_KEY=SG...
EMAIL_FROM="MintedScale <no-reply@mintedscale.com>"   # sending address
CONTACT_INBOX=anel@mintedscale.com                    # receiving address
```

Verify your sending domain with the provider first, or mail lands in spam.

Two emails go out per application, both **from** `no-reply@`:

| Mail | To | Reply-to |
|---|---|---|
| Full application | `CONTACT_INBOX` | the sender: hit reply and you reach them |
| Receipt, in the language they used | the sender | `CONTACT_INBOX` — their reply reaches you |

Nothing is ever sent *to* `no-reply@`, so that address never needs a mailbox.
`anel@` does — set up receiving separately (Cloudflare Email Routing is free).

### Google Calendar

1. Google Cloud → new project → enable the **Google Calendar API**.
2. Create a **service account**, add a **JSON key**, download it.
3. Open Google Calendar → your calendar → *Settings and sharing* → *Share with
   specific people* → add the service account's `client_email` with
   **"Make changes to events"**.
4. Fill in:

```bash
GOOGLE_SERVICE_ACCOUNT_EMAIL=mintedscale@project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIE...\n-----END PRIVATE KEY-----\n"
GOOGLE_CALENDAR_ID=anel@mintedscale.com
```

Keep the `\n` escapes and the quotes.

**Google Workspace only:** a bare service account cannot invite the visitor to
the event or create a Meet link — both need domain-wide delegation. If you have
Workspace, grant delegation for the `calendar` scope and set
`GOOGLE_IMPERSONATED_USER=anel@mintedscale.com`. Bookings will then send a real
invite with a Meet link. On a personal Gmail account, leave it blank: the event
is still written to your calendar and both parties still get the emails.

Nothing here is load-bearing. Unset it all and the site still takes applications
— it emails them instead of writing calendar events, and slots are offered from
studio hours marked "we confirm the time by email".

### Studio hours

```bash
BOOKING_TIMEZONE=Europe/Berlin     # hours are expressed here; visitors see their own zone
BOOKING_DURATION_MINUTES=45
BOOKING_LEAD_TIME_HOURS=24
BOOKING_HORIZON_DAYS=21
```

Weekends are closed and the daily slots (10, 11, 12, 14, 15, 16) live in
`src/lib/slots.ts`.

---

## Design

Two themes, Mint (default) and Dark Mint, as CSS variables on `html[data-theme]` at the
top of `src/app/globals.css`. The visitor's choice is kept in `localStorage` and applied
before first paint by the script in `[locale]/layout.tsx`. Type is Schibsted Grotesk.

The server renders every section in its finished state. Scripts then rewind and play the
animations, so the page is complete without JavaScript and with reduced motion.

---

## Languages

Two: English at `/en`, Bosnian at `/bs` — labelled **BHS**, since Bosnian,
Croatian and Serbian are one language for this purpose. Both are prerendered
at build time, each with its own `<html lang>`, canonical URL and `hreflang`
alternates, so both get indexed.

`/` redirects by `Accept-Language`: a browser asking for bs, hr or sr lands on
`/bs`, everything else on `/en`. The switcher in the header is real links, not
a JS toggle, so each language is a URL you can share.

Server-side messages are localised too — the visitor's language travels with
the form payload, so a validation error comes back in the language they are
reading.

### Adding or changing copy

```
src/lib/i18n/
  en.ts     English — also defines the Dictionary type
  bs.ts     Bosnian, typed against it
  index.ts  locales, getDictionary, {placeholder} filling
```

`bs.ts` is typed as `Dictionary`, so a forgotten key is a build error rather
than a blank spot on the page. Add a key to `en.ts` first, then to `bs.ts`.

**Numbers and URLs are not in the translations.** They live in
`src/lib/config.ts` — client links, people, services. If a
price sat in both language files, changing one and forgetting the other would
quietly show different numbers depending on the visitor's language.

## Structure

```
src/
  middleware.ts           locale negotiation for /
  app/
    [locale]/layout.tsx   font, metadata, hreflang, theme script
    [locale]/page.tsx     section order + JSON-LD
    globals.css           themes and all styles
    api/apply/            applications and bookings
    api/availability/     open slots (free/busy aware)
  components/             one file per section, each takes `t`
  lib/
    config.ts             ← URLs, people, clients (no language)
    i18n/                 ← all copy, per language
    demo-cues.ts          what the demo overlays point at, and when
    validation.ts         shared browser/server rules, localised messages
    slots.ts              studio hours, timezone maths
    google-calendar.ts    service-account JWT, free/busy, event creation
    email.ts              Resend / SendGrid over HTTP
    email-templates.ts    the studio notification and receipt
```
