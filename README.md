# Eastern Star Missionary Baptist Church, Louisville, KY

Website for Eastern Star Missionary Baptist Church (also "Eastern Star Baptist Church"). Founded in 1911. Pastor Rev. Marcus S. Moses.
"We Want To See YOU, At The STAR!!" · "If we strive together, we will arrive together."

- Services are held in the **Dr. Alex J. Moses Sr. Family Life Center, 824 S. 24th Street, Louisville, KY 40211**.
- Worship is in their fellowship hall (the Family Life Center). The brick church at **2400 Howard Street** is rented to **No More Limits Christian Church**.
- They feed the homeless every Wednesday at 12 noon and on the 1st and 3rd Saturday of each month (`feeding` in `src/lib/site.ts`).

Their old site was a Wix site at esbc2400.org. The domain expired on 2026-08-14 and was in its redemption period by 2026-09-26. Everything here was rebuilt from the Internet Archive copies of that site, plus their YouTube channel and a 2022 issue of *The Star* newsletter.

Preview: https://esbc2400.dfd.llc (hidden from search engines; see "Going live").

## Read this before editing (for people and AI assistants)

- **Next.js 16.2 (App Router) + React 19 + Tailwind CSS v4.** This is NOT Next 13/14:
  - Page `params` and `searchParams` are **Promises**. Write `({ params }: { params: Promise<{ slug: string }> })` and `await params`.
  - Never name a component prop `ref`; it is reserved in React 19.
  - Tailwind v4 has no `tailwind.config.js`. Colours and fonts live in `src/app/globals.css` under `:root` and `@theme inline`. Custom classes go inside `@layer components`.
- **Deploys:** every push to `main` auto-deploys on Vercel. Run `npm run build` first. If the type-check fails, the live site does not update.
- **Commit email** must be `Elimark1611@gmail.com`, or Vercel blocks the deploy.
- **Fonts are self-hosted** in `src/fonts/`:
  - Barlow Condensed is for headings, echoing the tall, heavy capitals on the church's flyers.
  - DM Sans is for body text.
  - Newsreader italic is for Scripture only.
  - Don't switch to `next/font/google`, because it can fail the Vercel build.

## Where things live

| To change… | Edit |
| --- | --- |
| Service times, addresses, pastor, radio stations, the story, ministries | `src/lib/site.ts` |
| Family Life Center prices, rules and rental contacts | `rental` in `src/lib/site.ts` |
| Featured and recent YouTube videos | `featuredVideo` / `recentVideos` in `src/lib/site.ts` (the ID is the part after `watch?v=`) |
| One-off announcements | `notices` in `src/lib/site.ts` |
| Navigation | `nav` in `src/lib/site.ts` |
| Photos | `public/photos/`. Alt text sits next to each image where it is used |
| Logo | `public/mark.png` (colour) and `public/mark-light.png` (navy windows turned white, for use over photos). Both are cut from the church's own 5000px logo file |
| Colours | `src/app/globals.css`. Red, navy and gold come from the logo; green is the Family Life Center's siding |

### Rules that keep the site honest

- **Notices expire by themselves.** Each notice has `endsOn: "YYYY-MM-DD"` (Eastern time), and the site hides it after that day. Keep `export const revalidate = 3600` on `src/app/layout.tsx` and `src/app/page.tsx`.
- **The year count is calculated** from 1911 (`yearsOfService()` in `src/lib/site.ts`). It rolls over each February, the anniversary month, so never type the number in.
- **Photos:** real church photos only, from the church's own site. No stock photos and no AI images. Don't name anyone in a caption unless the church has named them.
- **Phone numbers** (the church and the two rental contacts) are stored base64 and assembled in the browser by `src/components/Phone.tsx`. Never type the raw digits into a page.
- **No raw email addresses** on the site. Link to `/contact`.

## The signature pieces

- **The eastern star** (`src/components/EasternStar.tsx`): a night sky with one star rising in the east, beside Matthew 2:2. "For we have seen his star in the east, and are come to worship him."
- **Look for the gold stars:** the Family Life Center has three gold stars on its green front, so directions say exactly that.
- **The radio dial** (`src/components/RadioDial.tsx`): an old-style dial tuned to 104.7 FM and 1350 AM for the Sunday 8 am broadcast. It swings between the two stations until someone picks one. "Listen live" goes to WLOU's stream.
- **Family Life Center rental** (`/family-life-center`): the church's own price sheet (effective November 2025), the house rules, and a rental-inquiry form.

## Forms

All forms post to `/api/form`:

- plan-a-visit
- contact
- prayer
- Family Life Center rental inquiries

That route forwards each message to a Slack (or Teams) incoming webhook set in the `FORM_WEBHOOK_URL` environment variable. Until that variable is set, the forms answer "please call the church."

Spam protection: a honeypot field, a signed load-time token, a rate limit, and a no-links rule. An email address in a "phone or email" field is allowed.

## Going live

1. **The domain.** esbc2400.org (Domain.com / Network Solutions) expired on 2026-08-14. By 2026-09-26 it was in `redemptionPeriod` with the nameservers parked at `pendingrenewaldeletion.com`. The church can redeem it through Domain.com for a fee until about late October 2026. After that it drops and anyone can register it.
2. The old Wix paths (`/join-us`, `/general-1`, `/about`, `/leadership`, `/what-s-happening`, `/dr-alex-j-moses-sr-family-life-cent`) already redirect in `next.config.ts`. `/give` and `/contact` exist here.
3. **Email is not on the domain.** The church uses esbc2400@gmail.com and there were no MX records, so no mail setup is needed.
4. In Vercel, set `NEXT_PUBLIC_SITE_URL=https://esbc2400.org`. That turns on search indexing and fixes canonical URLs.
5. Set `FORM_WEBHOOK_URL`.

## To confirm with the church

- **Who is in the photos.**
  - The hero and "Our pastor" portrait is the man in the gold-trimmed robe. He matches Pastor Moses on the 115th-anniversary flyer and was in the old site's header.
  - The old Leadership page also showed two other preachers, in a pink suit and a blue plaid suit, with no names. They are not used.
  - Older family photos are left out until someone names who is in them.
- **The anniversary month.** February is assumed from the 115th anniversary service (Sunday, Feb. 15, 2026). The brick church's sign reads "Founded in 1911".
- **Dr. Alex J. Moses Sr.** The Family Life Center is named for him, and the 2022 newsletter lists "Dr. Rev. Alex J. Moses, Sr." The site does not say more about him. The church may want to tell his story.
- **YouTube.** The most recent upload in the channel feed was April 19, 2026. Update `recentVideos` if they are still posting.
- **The rental contract.** The old site linked a Word file ("RENTAL CONTRACT New.docx") that the Archive did not keep. The rental form promises to send the contract instead.
- **Phone numbers.**
  - The site uses (502) 618-0121, the number on the old site, the van and every flyer.
  - The CRM has (502) 471-6629, likely Pastor Moses's cell.
  - The 2022 site also listed (502) 774-4265.
- **Giving:** Cash App `$2400Howardst`, from the old site. No other online giving was found.
