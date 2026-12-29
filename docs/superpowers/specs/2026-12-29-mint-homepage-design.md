# Mint homepage: design

Date: 2026-12-29. Status: approved.
Visual reference: the approved mockup (`mintedscale-mockup/index.html`, kept outside the repo).
Where this document and the mockup differ on looks or motion, the mockup wins.

## Intent
MintedScale stops being a creator-only, revenue-share studio. It now sells services to
business owners, large and small, and to influencers: video editing, running
TikTok/Instagram profiles, websites, apps, custom software and AI. A visitor should
understand in seconds what we do, see it being done, and book a call.

## Goals
- Very little text; the work is shown, not described.
- Two themes, Mint (light, default) and Dark Mint, with a switch that remembers the choice.
- Clients carry the proof: Joker and Mario Mandarić with photo, name and app, then the four companies.
- One action across the page: book a call.

## Non-goals
- Pricing, blog, case-study pages, an admin, a CMS.
- Changing the booking hours, the calendar integration or the mail provider.

## Anti-goals
- Invented numbers, results, faces or team sizes (the README's house rule stays).
- A page that needs its animations to make sense, or that stutters on a phone.

## The page, in order
1. Nav: new mark (an M whose right leg rises) + MintedScale, language, theme switch, "Zakaži razgovor".
2. Hero: "Ti vodi posao. Mi sve ostalo." and three service rows (Budi viđen, Budi online, Radi brže).
   One row is lit at a time; a click goes to its demo.
3. Kako to radimo: three demos with three steps each.
   - Od snimka do objave: Joker teaser with labels, brackets and a timeline synced to the video.
   - Od skice do aplikacije: sketch, design, then a recorded walk through the Joker app.
   - Od poruke do termina: a chat that fills a calendar, marked as an example.
   Both phones are the same component, in iPhone 18 Pro proportions.
   Then results: 30-day views from our own Instagram dashboard, with the screenshot and its date
   (added at Anel's request).
4. Kako izgleda saradnja: Razgovor, Ponuda, Izrada, Objava, Održavanje.
5. Ko nam vjeruje: the two partners, then Accelit IT, Puzzles IT, TDT Training, Nationwide Appliance Repairs.
6. Ko šta radi: two things for "Ti", nine for "Mi", one short sequence.
7. Šta ti treba?: Anel Kujović (CEO), Aldin Lačević (Marketing Lead i Sales), "Tim iza nas"
   (Dizajn, Istraživanje, Testiranje), then the booking form.
8. Small footer: Instagram, TikTok, email.

Removed: problem, method, AI system, calculator, concept builds, intro film, FAQ, €0 upfront / revenue share.

## Booking form
Today it requires platform, username and follower count, which a business owner cannot answer.
New fields: name, email, what you need (one or more: Video i profili, Website, Aplikacija,
Softver i AI), a short message, and an optional company or profile link.
Unchanged: call or message, day and time picker, calendar event, both emails, honeypot, rate limit,
server-side slot check, shared validation.
- The honeypot field is already called `company`. The new optional field must use another name
  (`business`), or real leads would be dropped silently.
- Emails and the calendar event get the new fields, the new colours and "we" instead of "I".

## Languages, search and sharing
- `/bs` and `/en` stay, with the same type-checked dictionaries. English is written, not translated
  word for word. Hero: "You run the business. We do the rest."
- New title, description and structured data (Organization, WebSite, WebPage, both people).
  FAQ and VideoObject entries go, since that content leaves the page.
- New share cards, favicon and app icon. `ogVersion` goes up so previews refresh.
- The intro film files stay in `public/videos`, because links to them may exist elsewhere.

## Approaches considered
1. **New homepage inside this project (chosen).** Keeps booking, mail, languages and domain; replaces what is seen.
2. New project from scratch. Cleaner start, but rebuilds booking, mail and SEO for no visible gain.
3. Restyle the current page. Fastest, but leaves 13 sections written for creators.

## How it is built
- Same stack: Next.js 15, React 19, no new runtime dependencies. Tailwind is dropped; the styles are plain CSS.
- One component per section. Text in the dictionaries, facts and links in `config.ts`.
- Colours are CSS variables on `html[data-theme]`, set before first paint so the theme never flashes.
- Demo cue lists (time, label, box) are data files, separate from the components that draw them.
- Font: Schibsted Grotesk, self-hosted through `next/font`, with latin-ext.
- Videos are muted, inline, have posters, load only near the viewport and pause offscreen.
- Reduced motion shows a complete still page with video controls.
- Old components and gold styles are deleted; git keeps them.

## Quality bar
- Typecheck and production build pass.
- Checked in Chrome and Safari's engine at 390, 768 and 1280, in both themes and both languages.
- Booking tested locally in both modes with mail going to the console, including errors and a taken slot.
- Keyboard use, visible focus and readable contrast in both themes.
- No horizontal scrolling; no layout shift from the animations.

## Release
Branch `redesign/mint-homepage`. Push, preview, merge and deploy each need Anel's OK.
Going back is a revert of the merge.

## Calls made on Anel's behalf
- Mint is the default theme for everyone; the system's dark setting is not followed.
- The form sits at the bottom of the page, not on its own page.
- "Tim iza nas" carries no number.
- The teaser is cut before its "Uskoro, 15. novembar 2026" ending and plays without sound.
- The quoted title "Sve na jednom mestu." stays as it is in the video.

## Confirm before launch
- We really offer all nine items under "Mi", including filming, publishing and maintenance.
- Joker and Mario agree with how their name, photo and app are shown.
