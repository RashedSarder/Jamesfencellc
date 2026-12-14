# James Construction and Fencing — website

Next.js (App Router), TypeScript, Tailwind CSS and Lucide icons. One page plus an
estimate API route.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint && npm run typecheck
```

## Before launch: ask the owner

- [ ] **Which phone number?** The site leads with (573) 979-8585 (Facebook page
      and BBB). (573) 803-8931 (Google, Yelp, BBB "other phone") is shown in the
      contact section. Change either in `src/lib/site.ts`.
- [ ] **Service list.** Confirm privacy, cedar, vinyl, chain link and black
      two-rail fences, gates, repairs and storm damage (`src/content/services.ts`).
- [ ] **Insurance.** The Facebook page intro says "Fully insured". It is left off
      until the owner confirms it is current.
- [ ] **Decks.** Third-party listings mention deck work, but it could not be
      confirmed from the business itself, so the site does not offer it.
- [ ] **Logo, brand colors and photos.** None could be retrieved. The wordmark,
      colors and fence drawings were made for this site. The two photos are
      public-domain stock, labelled "Illustrative photo".
- [ ] **Reviews** to quote, with the customer's name as published.
- [ ] Licensing, warranty, years in business and hours are left off.
      The City of Jackson license record found by search showed as expired;
      check it before making any licensing statement.

## Adding content

**Project photos** — put files in `public/gallery/`, then list them in
`src/content/gallery.ts`:

```ts
export const projectPhotos: ProjectPhoto[] = [
  { src: "/gallery/backyard-privacy.jpg", alt: "Wood privacy fence around a back yard" },
];
```

The gallery and enlarge view appear automatically. Only use photos of the
company's own jobs.

**Reviews** — add real ones, word for word with a source link, to
`src/content/reviews.ts`.

**Logo** — replace the contents of `src/components/Logo.tsx` and
`src/app/icon.svg`.

## The estimate form

Without configuration it opens a pre-filled email in the visitor's own email app
and says plainly that nothing has been sent yet.

For direct delivery, create a [Resend](https://resend.com) account, verify a
sending domain, and set the variables described in `.env.example`
(`RESEND_API_KEY`, `ESTIMATE_FROM_EMAIL`, optionally `ESTIMATE_TO_EMAIL`), then
rebuild. Success is shown only after Resend accepts the message. Send one real
test request after setting it up.

## Facebook feed

The "Our work" section loads the official Facebook page embed as visitors scroll
near it, so their latest posts and photos show without any upkeep. Facebook may
set cookies, and its frame can log its own console errors. To require a click
instead, remove the `auto` prop in `src/components/Gallery.tsx`.

## Spam protection

The API route has a hidden spam trap and a per-instance rate limit. If spam gets
through, add a CAPTCHA or a shared rate-limit store.

## Deploying

Any Node host that runs Next.js (Vercel works with no settings). Elsewhere, set
`NEXT_PUBLIC_SITE_URL` to the real domain so canonical, Open Graph, sitemap and
structured-data URLs are filled in.

`jamesconstruction.com` is **not** this company's website: it belongs to an
unrelated New Jersey contractor. Do not point anything at it.

## Sources (checked December 2026)

| Fact | Source |
| --- | --- |
| Name, address, phone 979-8585 | [BBB profile](https://www.bbb.org/us/mo/jackson/profile/fence-contractors/james-construction-and-fencing-0734-310592745) |
| Name, phone 979-8585, free estimates, service area | Header of the [Facebook page](https://www.facebook.com/jamesfencing/), seen in its official page embed |
| Email, fence types, gates, storm damage repair | Facebook and directory text as returned by web search (not seen on the page directly) |
| Phone 803-8931 | BBB "other phone" and [SEMO Showcase](https://www.semodeals.com/jackson-fencing-contractors.html) |
| Hero photo | [rawpixel, CC0](https://www.rawpixel.com/image/5957936/free-public-domain-cc0-photo) |
| Picket photo | [rawpixel, CC0](https://www.rawpixel.com/image/6063659/free-public-domain-cc0-photo) |
