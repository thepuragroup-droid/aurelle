# Homepage studies (archived)

The three homepage directions built on 2026-12-23. The owner picked **v2 Ghosted Wordmark**, which is now `app/page.tsx`.
These files are kept for reference only: they are excluded from the TypeScript build and are not routed.

- `v1-couture-catalogue.tsx`: condensed didone + script, cream / pale sky / plum (from taste library: ERA Residence, Lifestyle Real Estate)
- `v3-vitrine.tsx`: museum display case, numbered index of works (original). Uses `vitrine.tsx`, `rim-text.tsx`.
- `index-studies.tsx` and `study-bar.tsx`: the chooser page and floating switcher.

To bring one back, move it under `app/<route>/page.tsx`, restore its component imports to `@/components/...`, and import its fonts from this folder's `fonts.ts` (moved out of `app/fonts.ts` so the live site does not preload them).
