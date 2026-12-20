# bookevents.app marketing site

Next.js site for Book Events, the Shopify app in
[productdetroit/bookevents-app](https://github.com/productdetroit/bookevents-app).
Follow that repo's `AGENTS.md` conventions where they apply (Jira project BE,
issue key in commits and PR titles).

## The one rule for copy

Every feature sentence on this site must describe code that is shipped in
`bookevents-app` main, or sit in the Roadmap section as "Next" or "Later".
Before merging a copy change, check each claim against the app repo and the BE
Jira board; a claim with an open ticket goes to the roadmap, not the feature
list (BE-162). The same applies to badges: no "Built for Shopify" until the
badge is awarded (BE-122).

## Where things live

- `app/page.tsx` composes the sections in `app/_components/`.
- `app/_content.ts` holds shared constants (install URL, canonical host).
- Deployed on Vercel; `main` is production.
