# SCOPE: Evenweek 2.0, answer first

Date: 2026-08-19

<!-- Frozen 2026-08-19. v11 and everything before it is archived at docs/archive/v11/.
     Builder is read-only on this file. Changes go in the Changelog, not the features. -->

---

## Problem

v11 worked and was hard to use. Not because of colour or layout, though both were wrong at times,
but because of **order**. It asked for nine things before it answered one: country, job, rates,
typical hours, pension, ceiling, outgoings, categories, goals. A first-time user landed on a
confident `0.0 hrs/week` with a green tick, which read as success and meant "I have nothing to work
with."

The h1 asks *how many hours does your life cost?* The app refused to answer until you had done
homework. Every competitor gives value in one action. [`COMPETITION-UK.md`.]

## The shape of 2.0

**Two questions produce the number. Everything else is a refinement you add when you have a reason to.**

That is the whole idea, and every decision below follows from it.

| Then | Now |
|---|---|
| Configure a model, then get a number | Get a number, then improve it |
| Nine fields before value | Two fields, about 30 seconds |
| Refinements are prerequisites | Refinements are offered, each with a stated reason |
| "Baseline", "ceiling", "blended rate" | "hours a week", "your limit", "what an hour pays" |

## Carried in unchanged, not up for debate

- **The legal boundary.** The app never reorders, ranks, recommends or evaluates one obligation against another. Art. 39E RAO, FCA PERG 17. It binds copy AND colour. Not a version decision.
- **The tax tables.** Nine countries, audited in `TAX-ACCURACY-AUDIT.md`. **Ported from the archive, not retyped from memory.**
- **`COPY-DECK.md` and `DESIGN-TOKENS.md`.** Voice, contrast-verified palette, colour-vision-checked ramp. Light is the default and dark is chosen.
- **No account, no server, no bank connection.** The trust proposition. [`PROJECT.md` §2.]

---

## Features, 2.0 ONLY

### 1. Two-question start

- Cold open shows one line and one button. No numbers, no seed data, no feature list.
- **Question 1: what you earn an hour.** **Question 2: what your month costs, as one number** (D5). Splitting it into items is a refinement, not a prerequisite.
- **Country is inferred, never asked** (D4). Read `Intl.DateTimeFormat().resolvedOptions().timeZone` first, since a timezone maps to a country more reliably than a language tag; fall back to `navigator.language`; fall back to United Kingdom. The result is shown as a changeable line, not a question: "United Kingdom, change this".
- Inference can be wrong, so the line is visible on the first screen where money appears, not hidden in Settings. A wrong country means a wrong tax model and therefore a wrong number, which is the one error this app cannot afford to make quietly.
- Answering both lands directly on the number. No confirmation step, no summary screen.
- Each answer commits to storage as it is given, so closing the tab mid-flow resumes.
- An "I have a backup file" route on the cold open goes straight to import.

### 2. The answer

- One screen, one figure: **hours a week**, with the two inputs restated in one plain line underneath, e.g. "£1,240 a month, at £11.24 an hour after tax."
- **When an input is missing the screen says what is missing.** It never shows `0.0` with a tick. A zero that means "not set up" and a zero that means "nothing to cover" must not look the same.
- No jargon on this screen. Not "baseline", not "ceiling", not "blended".
- The figure never renders `Infinity`, `NaN`, or a fabricated number.

### 3. Refinements, offered not required

- Below the answer: a short list of ways to make it more accurate. Each is **one tap, and each states what it buys**, e.g. "Add a second rate, if you're paid differently for different work."
- The set for 2.0: add another rate · split your monthly cost into items · set a limit on your hours · add a one-off goal · add a second job.
- Every refinement is optional and reversible. The app works with none of them.
- Adding one updates the number immediately and visibly.

### 4. Log what you worked

- **One** control to add a shift. Not three.
- A shift records date, job, rate applied, start, end, break. Rate and job name are snapshotted at log time so later edits cannot rewrite what you were paid.
- The week's shifts show hours and pay per shift, and one total.
- Overnight shifts must stay correct across a month boundary and the October clock change.

### 5. Weeks

- Banking a week freezes what it covered, so a later edit cannot rewrite history.
- Week rows read newest first: date, hours, earned, and what it reached **in your own order**.
- **An empty Weeks screen says so.** v11's said nothing at all.

### 6. Settings and the compliance surface

- Country and currency, appearance, export, import, reset. All in one place, reached from the header. **Not scattered between the header and a panel.**
- Tax disclaimer, accurate to what is actually simplified.
- Plain not-debt-advice statement with a pointer to free regulated debt advice.
- WCAG 2.2 AA: every token pair at 4.5:1, no state conveyed by colour alone, visible keyboard focus.

### 7. Words a tired person can read

- Reading age around 9. Short sentences, common words, second person.
- **One word for one thing across the whole app.** v11 had "Your jobs" containing "Employer" and a button called "+ Job". 2.0 picks one and uses it everywhere.
- Nothing appears twice on one screen. v11 showed the same week's figures in two cards.
- Every string written by `evenweek-copywriter`, checked against Rule 0.

### 8. Storage, a clean break

- **A new key and a new schema. Nothing is migrated from any previous version** (D6). The two-question
  flow and the refinements define the shape; the shape is not inherited from a model built for a
  different product.
- Old keys `shiftPlanner.v5` and `shiftPlanner.v6` are **never read, never written, never deleted.**
  Data already on a device is left exactly where it is, and the archived v11 app at
  `docs/archive/v11/index.html` still opens and still exports it.
- No reserved fields for deferred features. v11 carried an empty `protectedBlocks` to dodge a future
  migration; a schema that is happy to change does not need to hoard.
- Export and import round-trip at the new schema.
- A blob declaring a higher schema version is refused and left untouched, never downgraded.

---

## Navigation

Four screens, named after what you'd actually ask:

**Now** (the number, log a shift) · **Earn** (jobs, rates, hours, your limit, what an hour pays) ·
**Outgoings** (monthly items, goals, where the hours go) · **Weeks** (history).

"Earn" and "Outgoings" mirror the two opening questions on purpose (D2). **"Owe" was rejected**: the
screen also holds savings and spending, and a savings pot is not something you owe. "Bills" is too
narrow for the same reason, and "Expenses" reads like something you claim back from an employer.
"Outgoings" is the everyday UK word, already used in the app, and it carries no implication of debt,
which matters for a product that must never look like it advises on debt. Cost: nine characters
against four, in a four-column tab bar. Acceptable at 11px, and the Builder must verify it does not
wrap on a 320px viewport.

**A workplace is a "job", everywhere, with no exceptions** (D3). A job holds one or more rates. The
words "employer" and "workplace" do not appear in any visitor-facing string. v11 shipped a card
headed "Your jobs" containing a field labelled "Employer" and a button reading "+ Job".

---

## NOT in 2.0

- **PWA, offline, install.** Real, and it is not what makes this usable. v2.1.
- **Multiple currencies, dated obligations, protected time.** All were v11 scope. All are refinements on a product that first has to be worth opening.
- **The feedback route and the ICO/privacy surface.** Triggered by collecting data; 2.0 collects nothing. Ships when the feedback route does.
- **Accounts, sync, any backend.** Gated on real users.
- **Any ranking or recommendation between obligations.** Permanently out.

---

## Decisions, answered 2026-08-19

| # | Decision | Why |
|---|---|---|
| D2 | Screens are **Now / Earn / Outgoings / Weeks** | "Owe" rejected: the screen holds savings and spending too. See Navigation |
| D3 | A workplace is a **job**, everywhere | One word for one thing. v11 used three for this |
| D4 | Country is **inferred from the browser**, shown as a changeable line | Removes a question from a flow whose whole point is brevity |
| D5 | Question 2 takes **one number** | Splitting into items is a refinement. Slow is what went wrong |

**Still standing, unanswered:** whether to overrule the port-not-rewrite deviation. The instruction
was to reset all code; the tax tables and the v6 schema/migration are currently scoped as ported.
Silence leaves them ported.

## Freeze

FROZEN: 2026-08-25

## Changelog

<!-- None. -->

**[2026-08-19] Feature 8 replaced: clean-break storage.** Frozen scope originally carried v6 and its
v5 migration forward as the one ported piece of code. The human then chose a completely new schema
with blank data, and explicitly asked that nothing conflicting be carried over. This removes the
`employers` versus `jobs` clash the architect pass found in their own on-disk blob, removes two
legacy fields that existed only for deferred features, and removes the migration entirely. Cost,
stated plainly: their existing data is no longer read by the app. It is not destroyed, and the
archived v11 build still exports it.

**[2026-08-19] Your limit removed; outgoings gain a weekly option.** Both from the human using the
build. The limit (most days a week, most hours a day) earned its place in v11 because the app
passed judgement on whether a week was sustainable; 2.0 does not, so the section collected two
numbers and did nothing with them. Removed, along with the refinement that offered it. Separately,
an outgoing can now be marked "a week" instead of "a month" and is converted at 4.345 weeks a
month, with the monthly equivalent shown under any weekly row. Rent and some bills are genuinely
weekly, and making the user do that conversion is the arithmetic this app exists to remove.

**[2026-08-26] Renamed: Shift Planner is now Evenweek.** Not a scope change; no feature,
boundary or acceptance criterion moves. Recorded here because a frozen document that quietly
changes its own title is a frozen document nobody trusts. Reason: "shift planner" is the search
term for rota-management apps (Supershift, When I Work, Deputy), a category this product does not
compete in and deliberately is not. `COMPETITION-UK.md` already noted those competitors own that
app-store term. The name promised a rota and delivered a calculator. Storage key `shiftPlanner.2`
is UNCHANGED and stays unchanged: renaming it would hide every existing user's data, which is the
exact failure Feature 8 was written to avoid.

**[2026-08-27] Goals now feed the number. They previously did nothing.** Found while auditing the
app against the questions it is meant to answer. Goals were stored, editable and rendered, and
never entered the calculation or the coverage check, so "add something you are saving for" bought
nothing at all. A refinement that buys nothing is not a refinement. A goal now contributes its
weekly share while it runs, stops when its weeks are up, stays visible marked finished, and the
answer screen states how many of the hours are for goals. Goal progress is reported SEPARATELY from
the coverage waterfall rather than being slotted before or after your monthly items, because
choosing that order would be the app ranking your obligations.


**[2026-08-27] Entry model: settled rows plus a sheet, replacing always-open fields.** From the
human testing the build on a phone. Every value in the app was a permanently-open text input, so
nothing ever read as decided and the screen looked like a form abandoned halfway through. Worse,
open fields carry their own width: a job row of five controls could not fit a 393px screen, and one
overflowing row widened its card and clipped every value to its right. Jobs, outgoings, goals and
shifts now render as read-only rows at rest and open a single sheet to add or edit. Save is the
moment something commits; Cancel discards. The sheet reopens blank after a save so adding several
in a row stays quick. Cost, stated plainly: setup takes more taps than typing down a list did.
Option B (keep every field on the card, stacked) was shown and rejected: it fixed the width and
none of the permanence.

**[2026-08-27] What you keep an hour becomes a figure and a bar, not a table.** The answer was the
last row of a five-row table, which is the least prominent place on the card. It is now the
headline, with a segmented bar showing the split. The bar states composition only. It does not
rank deductions, label any of them, or imply anything should be done about them, and colour carries
nothing the text labels do not already say. Pension uses ochre rather than sage because sage means
"covered" everywhere else in the app and reusing it would imply pension is a good outcome, which is
the app holding an opinion about the user's arrangements. Small segments carry a minimum width so a
low rate with no pension does not render a slice too thin to see.

**[2026-08-27] Goal progress and the mid-week figure.** Both found auditing the app against the
questions it exists to answer, and both are gaps in features already frozen rather than new ideas.
Goals had a deadline and a weekly cost but no accumulation, so "help me work towards that" was
answered only in the sense that the hours went up. Banked weeks now accumulate per goal: put aside
so far, against the target, with weeks remaining. Separately, the app could tell you the hours you
need and list the shifts you logged, but never the one number a shift worker wants mid-week: how
far through the week's target you are. This week now states hours so far against hours needed.
Neither reports whether you are doing well; both report position only.

**[2026-09-06] Deductions are worked out per pay period, not as one annual effective rate.** From
the human comparing a real payslip against the app. The app applied a single effective rate to
every hour, derived by annualising declared typical hours. That is exact only in a week of exactly
those hours and drifts both ways as the week varies, which is every week for a shift worker. At
14.25 an hour on a 30 hour basis it was 17.34 under on a 10 hour week and 45.10 over on a 50 hour
week. Two causes. UK National Insurance is charged per pay period, not annually: over 242 in a week
means NI that week whatever the year looks like. And income tax under PAYE is cumulative, not a
flat percentage. Each job now carries whether it pays weekly or monthly, because the NI threshold
is 242 a week or 1048 a month and the app cannot pick the right one without being told.

**[2026-09-06] A tax code per job.** Same source. A second job normally sits on a BR code, taxed at
20 percent with no personal allowance because the allowance is already used against the first job.
The app pooled both jobs and applied the allowance once across the total, so it overstated take-home
on the second job by roughly 12 to 22 a week at the human's own rates. Codes are issued per job by
HMRC, so they are stored per job. Parsed: the numeric prefix as an allowance, L, BR, D0, D1, NT, K
codes, the S and C prefixes for Scotland and Wales, and the W1, M1 and X emergency markers, which
mean the period is taxed on its own rather than cumulatively. Scotland has six bands and its own
thresholds; a code starting S uses them.

**[2026-09-06] A shift shows what it earned; the week shows what it kept.** Consequence of the
above, and a correction of something that was quietly wrong. Deductions depend on the whole pay
period, so no honest figure can be attributed to one shift in isolation: the same shift is worth
different amounts depending on what else you worked that week. Shift rows now show gross for that
shift. Net appears at week level, where it is a real number.

**[2026-09-06] A banked week is one line, and you say what you actually set aside.** From the human.
The row states date, hours, earned, how many of your items it reached, and what was left over. It
opens for the detail, where you tick which goals you genuinely moved money to. Goal progress counts
only what is ticked. The app previously inferred it from arithmetic and recorded the inference as
fact, so progress drifted from what was really in the account. Ticking is a record of what the user
did. The app still does not decide, suggest or order anything: the ticks are the user's account of
their own week.

**[2026-09-06] The other eight countries are labelled simplified.** The per-period and tax-code work
is UK only this round. Every other country keeps the annual effective-rate estimate and says so
where the figure appears, rather than implying a precision it does not have. Nine payroll systems
verified to the standard where being wrong is worse than being absent is several sessions of work,
and the UK is the user base.

FROZEN: 2026-09-06
