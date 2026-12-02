# iGA Charity Tournament 2027: Website Build Instructions

You are building the website for the **iGA Charity Tournament 2027**, a charity football event organised by the **iGaming AFRIKA Summit (iGA Summit)** community. Use **Next.js** and **Tailwind CSS**.

## 1. Before you write any code

The project owner will provide **a reference website link and a set of images** as design inspiration.

- Link: `[REFERENCE URL: to be provided]`
- Images: `/design-reference/` (to be provided)

Do this in order:

1. If either is missing, ask for it. You may scaffold the project and build content/data files while waiting, but do not design the visual layer yet.
2. Open the link and every image. If you cannot load the link, say so and ask for screenshots. Do not guess what it looks like.
3. Write a short design brief in `docs/design-brief.md`: layout, type, colour, spacing, imagery, motion, and what you will not carry over.
4. Wait for approval of the brief, then build.

The references are **inspiration only**. Do not copy their code, text, logos, photos or distinctive artwork. Reference images are not site assets unless the owner says they may be published.

## 2. Event facts (source of truth)

| Item | Detail |
|---|---|
| Event | iGA Charity Tournament 2027 |
| Organiser | iGaming AFRIKA Summit (iGA Summit) |
| Date | Thursday, 6 May 2027 |
| Kick-off | 12:30 PM, **proposed** (East Africa Time) |
| Venue | Goan Gymkhana, Nairobi, **proposed, not confirmed** |
| Format | Seven-a-side, four mixed teams, **proposed** |
| Teams | Simba (Red), Ndovu (Black), Chui (White), Mamba (Green) |
| Competition | Round-robin, then classification matches or a final as time permits; drawn matches may go to penalties |
| Participants | Former national-team and professional footballers, coaches, referees, summit delegates, gaming and technology representatives, sponsors, partners, guests, media |
| Programme | Registration, team allocation, kit distribution, opening formalities, matches, awards, sponsor acknowledgements (no times set) |
| Awards | Trophies for all teams, medals for all players, subject to approval |
| Summit | 4-6 May 2027, Sarit Expo Centre, Nairobi |
| Partnership enquiries | info@igasummit.com (iGA Summit Partnerships Team) |

### Background copy points
- The tournament is a fundraising and engagement event for the iGA Summit community.
- The first tournament was held on 6 May 2026 at Goan Gymkhana, with former professional players, coaches, officials and summit delegates.
- The first iGA Summit (4-6 May 2026) attracted more than 3,000 delegates. This is a summit figure, not tournament attendance.
- Why football: it brings people together, supports health and well-being, and lets delegates unwind after two busy summit days.

### Causes
- Water, sanitation and hygiene: boreholes, safe water, toilets, handwashing stations, rehabilitation of facilities
- Education: learning materials, school infrastructure, accessibility, equipment
- Healthcare: medical equipment, health-facility support, access initiatives
- Other community causes that pass needs assessment, due diligence and approval

### 2026 legacy project
Proceeds from the 2026 tournament remain directed to the originally designated **water and sanitation** initiative. Report it separately from 2027 projects. Its progress is **not yet verified**: show "Update coming" until the owner supplies facts.

## 3. Content rules (do not break these)

1. **No fundraising target or minimum.** Never show US$10,000 or any goal, and no progress bar toward an overall target. Gifts of any amount are welcome.
2. **Tournament only.** No pages, sections or copy about any parent or umbrella organisation, even if it appears in source documents or on reference sites. Use "proposed" where the table does.
3. **Mark proposed items** (venue, kick-off, format) visibly as subject to confirmation.
4. **No invented content:** no fake projects, sponsors, logos, testimonials, player names, scores, statistics, amounts raised or ticket prices.
5. "Borehole Drilling in Kwale" is only an illustration in planning documents. **Never publish it** as a project.
6. No appeal for a project until it is verified, approved and has a published profile.
7. Keep money for running the event clearly separate from money donated to charitable projects.
8. Do not publish internal material: budgets, risks, open decisions or committee notes.
9. If the concept note PDF is in the repository, do not take facts from its extracted text. It contains a hidden older draft. This file is the source of truth.
10. Missing information gets a clear "To be announced" state and a `TODO(owner)` comment.

## 4. Tech stack

- Latest stable Next.js, App Router, TypeScript (strict)
- Latest stable Tailwind CSS, with design tokens defined in CSS using `@theme`
- Server Components by default; client components only for interactivity
- `next/image`, `next/font`, Metadata API
- ESLint and Prettier
- No database, CMS or UI kit in version 1 unless the owner asks

Check the current official docs for setup steps rather than relying on memory.

## 5. Structure

```
app/            routes
components/     ui/ (primitives), sections/ (page blocks)
content/        typed data: event.ts, teams.ts, projects.ts, sponsors.ts, faqs.ts
lib/            helpers
public/         approved assets only
design-reference/  inspiration, never served
docs/           design-brief.md
```

All event facts live in `content/`. Never hard-code dates, venue or contacts in components.

## 6. Pages

| Route | Contents |
|---|---|
| `/` | Hero (name, date, proposed venue), countdown, about, four teams, causes, 2026 story, sponsor call-to-action |
| `/tournament` | Format, programme, participants, venue status, player safety |
| `/teams` | Four team cards in team colours; rosters "To be announced" |
| `/causes` | Four cause areas; how projects are selected and verified |
| `/projects/[slug]` | Project profile template (see below); not publicly listed until a real project exists |
| `/impact` | 2026 legacy project status; space for the impact film and reports |
| `/sponsors` | Partnership categories, enquiry call-to-action, approved logos only |
| `/donate` | "Contributions open soon" state; no payment form |
| `/contact` | Partnership email and enquiry details |

**Project profile fields:** name, beneficiary, location, need, intervention, preliminary budget or cost bands, expected results, delivery partner, status, milestones, reporting plan, photos, restricted or unrestricted giving.

**Partnership categories (no prices):**
- Headline tournament sponsor: supports event delivery; shirts, signage, digital branding, on-stage acknowledgement
- Supporting charity partner: funds a named approved project; website recognition and agreed visibility
- Strategic partner: in-kind services such as medical, equipment, production, transport or venue
- Individual or corporate donor: any voluntary amount; acknowledgement and project updates

**Player safety:** medical support, an emergency response plan and the ability to pause matches are planned. Do not promise specific provisions such as ambulance numbers.

## 7. Donations (later phase)

Do not integrate any payment provider until the owner confirms the provider, receiving account, permission to fundraise legally and at least one approved project. Keep `/donate` behind a `donationsEnabled: false` flag. When enabled, donations must be optional, show project, amount, currency and any fees, take consent and confirm before payment.

The donation option inside iGA Summit ticket checkout is a separate system and is **out of scope**.

## 8. Design direction

The approved references (section 1) lead the design. Until then, these colours, estimated by eye from the concept note letterhead, are placeholders. Confirm exact values with the owner.

- Deep green `#1A3A28`
- Green `#169F40`
- Lime `#BED630`
- White `#FFFFFF`

Mobile first. Energetic and sporting, but credible enough for a charity. Team colours are accents, and a team is never identified by colour alone. Use logos only from files the owner supplies.

## 9. Quality bar

- WCAG 2.2 AA: contrast, keyboard use, focus states, alt text, reduced motion
- Responsive from 360px wide upward
- Lighthouse 90+ for performance, accessibility, best practices and SEO
- Unique title and description per page, Open Graph image, sitemap, robots
- Event structured data using only confirmed or clearly qualified facts
- Countdown handles Africa/Nairobi time and shows a sensible state after the event
- Any form must say what data it collects and why; add no analytics or tracking without approval

## 10. Working method

1. Scaffold and add `content/` data
2. Design brief, then approval
3. Layout, navigation and shared components
4. Home page, then review with the owner
5. Remaining pages
6. Accessibility, performance and SEO pass

After each step, run type check, lint and production build, fix failures, and report what is done and what is blocked. Ask before adding dependencies, deploying or pointing a domain.

## 11. Needed from the owner

- [ ] Reference website link and design images
- [ ] Tournament and iGA Summit logo files, brand colours and fonts
- [ ] Publishable photos from 2026, with permission from people shown
- [ ] Confirmed venue, kick-off time and format
- [ ] Approved 2027 project profiles
- [ ] Verified 2026 project update
- [ ] Confirmed sponsors and logos
- [ ] Player and team registration process
- [ ] Website domain and hosting access
