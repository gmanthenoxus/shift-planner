# Parking Lot — ideas wait here for next version
<!-- Append-only. Written by scope-clerk (or manually if the clerk isn't running).
     Reviewed by the human at retro ONLY. Nothing in here is a commitment. -->

<!-- Entry format:
## [YYYY-MM-DD] <one-line title>
Source: <user | builder | other agent>
Verbatim: "<the idea exactly as stated>"
(optional) ESCALATE: build may be blocked without this
-->

<!-- RESET 2026-08-19 for 2.0. Everything parked against v9 and v11 is archived verbatim at
     docs/archive/v11/PARKING-pre-2.0.md. It was not carried forward because most of it was
     parked against a product that no longer exists: a single-scroll app with a nine-field
     setup. Re-parking it here would import the assumptions 2.0 exists to escape.

     Three items from that list are NOT lost, they were promoted into governance instead:
       - seed data, resolved by SCOPE 2.0 f1 (cold open is empty)
       - PWA / add to home screen, now SCOPE 2.0 "NOT in 2.0", explicitly v2.1
       - shift duplication, multi-currency, dated obligations, protected time,
         all now SCOPE 2.0 "NOT in 2.0" with reasons

     Nothing else from before 2.0 is a commitment. This list starts empty. -->

| # | Parked | Raised by | Date | Why parked |
|---|---|---|---|---|
| P1 | Show the Evenweek lockup in the app header | Branding pass | 2026-08-26 | A visual change to a frozen build. The name is not currently displayed anywhere in the UI, only in the tab title. Maps to no numbered SCOPE feature |
| P2 | Meta description for the page `<head>` | Branding pass | 2026-08-26 | Visitor-facing copy. Standing order 11 routes it through `shift-planner-copywriter`, not the Builder and not a branding pass |
| P3 | Rename the repo and the GitHub Pages URL to `evenweek` | Branding pass | 2026-08-26 | Breaks every link already shared, including the one in `LINKEDIN-2.0.md`. Human decision, needs a redirect plan first |

## [2026-09-06] Pay type and shift type
Raised by Moses while choosing the per-period tax model: "when we eventually add pay type or shift
type then we expand as needed or could implement that now."
Split in two, because one half was load-bearing and the other was not.
- **Pay frequency (weekly or monthly): BUILT, not parked.** The per-period model cannot pick the
  right NI threshold without it (242 a week or 1048 a month), so it went in as part of the approved
  change rather than waiting.
- **Shift type (overtime, premium, night, bank holiday rates): PARKED.** Not in SCOPE 2.0 or the
  2026-09-06 amendment. It needs a decision about whether a premium is a separate rate the user
  picks per shift (which the rate model already supports) or a multiplier on a base rate (which it
  does not). That is a scope call, not a build call.

## [2026-09-06] Cumulative PAYE across the tax year
Not raised by anyone; found while building. The app taxes each period on its own, which is exactly
right for a W1, M1 or X code and an approximation for everyone else. True cumulative PAYE gives the
allowance to date and refunds in a light week, which this app cannot do because it stores no
year-to-date figure and no tax-year boundary. Parked rather than built: it needs a schema change
and a decision about what happens when someone starts using the app in November.

## [2026-09-06] The other eight countries' withholding systems
Every one has a tax-code equivalent: Germany's Steuerklasse (six classes, VI for second jobs),
Ireland's RPN, the Netherlands' loonheffingskorting, Canada's TD1 claim code, the US W-4, and
Australia's tax-free-threshold declaration. Deliberately not built this round per the human's
decision; those countries are labelled simplified instead. Listed here so the research is not
repeated from scratch.
