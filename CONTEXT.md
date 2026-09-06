# CONTEXT: Evenweek

Last verified: 2026-08-29
Status: shipped (2.0 live), refinements ongoing
Live at: https://gmanthenoxus.github.io/shift-planner

> This file is the only source for published copy about this project. See CLAUDE.md.
> Drafted by Claude from the repo on 2026-08-29 and **needs Moses' read-through** before any
> line of it reaches the public.

## One line

Evenweek tells shift workers how many hours a week they actually need to work, after tax.

## What it actually does

You tell it what you earn an hour and what your month costs. It works out the hours. Two questions, about a minute, and every refinement after that is optional rather than a prerequisite.

It handles several jobs at several rates blended by the hours actually worked, goals with a deadline folded into the weekly figure, shift logging with the rate snapshotted at log time so editing a rate never rewrites old pay, and tax models for nine countries or a flat custom rate.

Nothing leaves the browser. No account, no server, no analytics, no network requests at all. Export and import as JSON.

## Why it exists

Moses' own rota. Security work is hourly, the rates differ by role, and the question that actually matters is not "what do I earn" but "how many hours do I need this week."

The more interesting half of the story is version one. It worked and it was hard to use, not because of how it looked but because of the order it asked things in: nine questions before it produced a single answer. A first-time user landed on a confident `0.0 hrs/week` with a green tick, which read as success and actually meant "I have nothing to work with." Version 2.0 inverted it. Two questions produce the number, and everything else is a refinement you add when you have a reason to.

That inversion, answer first then refine, is the whole design idea and the most useful thing to say about the project.

## Current status, honestly

2.0 is live and works. The repo is still named `shift-planner` on purpose: renaming it would break the live URL and every link already shared.

Known open items: it has never been measured on a real phone (the sandbox has no browser, so mobile layout is reasoned from CSS and screenshots rather than observed), and the QA verdict predates the most recent changes, so the current build has not been formally re-verdicted.

## Verified facts

| Claim | Value | Source | Safe to publish |
|---|---|---|---|
| Live URL | https://gmanthenoxus.github.io/shift-planner | Fetched and confirmed live 2026-08-29 | yes |
| Name | Evenweek, sentence case, one word, always | docs/design/BRANDING.md | yes |
| Headline question | "How many hours a week do you need?" | Live site h1 | yes |
| Onboarding | Two questions, about a minute | Live site and SCOPE.md | yes |
| Tax coverage | UK, Ireland, Germany, France, Netherlands, Spain, US, Canada, Australia, plus custom flat rate | README.md, audited in TAX-ACCURACY-AUDIT.md | yes |
| Privacy | No account, no server, no analytics, zero network requests | README.md and SCOPE.md | yes |
| Repo name | Still `shift-planner`, deliberately, to preserve the live URL | README.md comment | yes |

## Do not say

- **Do not call it Shift Planner in public copy.** The product is Evenweek. The repo name is a URL-preservation decision, not the product name.
- **Do not present it as tax software or financial advice.** It ships a disclaimer for a reason: these are simplified effective-rate estimates, planning guidance, not a payslip. The app never ranks, orders, recommends or evaluates one obligation against another, and that boundary is a legal constraint, not a style choice.
- **Do not claim user numbers or downloads.** None are measured; the app has no analytics by design, so no such number can exist.
- **Do not say it connects to a bank or imports payslips.** It does neither, and the fact that it cannot is the trust proposition.

## Public / private

**Public:** what it does, the answer-first design inversion, the nine-countries tax coverage, the privacy architecture, the version-one failure and what it taught.

**Private:** Moses' actual wage rates, his hours, his money goals, visa or immigration matters, anything more precise than "UK", and day-job specifics.

## Related

- **Sporelo** (`/Users/noxus/Builds/Sporelo`): the other shipped tool. Same architecture family (local-only, offline, no account), separate brand.
- **Noxus**: Moses' personal builder brand and portfolio. Evenweek sits under it comfortably, unlike Sporelo.
- **Parked idea:** SIA licence renewal and top-up training costs, expressed in shifts. Fits here as a refinement rather than as a separate app.
