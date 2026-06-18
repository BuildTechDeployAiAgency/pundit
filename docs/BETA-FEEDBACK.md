# Pundit — Beta Feedback → Feature List

> **Source:** WhatsApp "Team Beta" group, 16–18 Jun 2026. Fadi's tournament group beta-tested **Elie Kawkabani's** WC2026 app (a Claude.ai artifact, V34 / 34C — tabs: Matches, Tournament Rankings, Groups, Predictions, Rules, FSC Cup, Simulation). Diogo built **Pundit** as a separate score tracker, shared it, and joined the group.
> **Why it matters:** this is feedback from the **exact target users of Pundit's exact use case** — a custom-scored WC2026 friend pool. Every ask below is real demand from real testers.
> **Testers:** Fadi Kuwait (organizer), Elie Kawkabani (V34 dev), Milo Kaba, Mark Kaba, Rita Chammas (social/marketing/branding lens), Ghassan Abed, Diogo (Pundit).

---

## Positioning — Pundit is a MULTI-TENANT platform

Pundit is **not** a single WC2026 app. The **engine/mechanic is the reusable core**: any admin (commissioner) can **spin up their own named pool**, which runs the **same shared engine** with **their own roster, context, and rules** (config-as-data). Many pools, one engine — built for scalability from day one.

**So:** every feature below is a **per-pool capability that all tenant pools inherit**, not a one-off for the WC pool. Investing in the shared engine (esp. the what-if/simulation asks) compounds across every pool ever created.

---

## Strategic read

The beta both **validates Pundit's core bets** and hands a **ready-made differentiator**:
- The two most-wanted asks (**what-if + future simulation**) are exactly the *dynamic-analysis* edge that `MARKET.md` found incumbents lack. Elie's V34 is already chasing a "Simulation" tab — confirming the demand. Built into Pundit's shared engine, **every tenant pool gets it for free**.
- Pundit's IA choices are pre-validated: V34's **7 tabs overflow mobile** (needs landscape); Pundit already consolidated to **4 tabs**.
- The one real bug reported (a manual bonus not syncing until refresh) is precisely the **in-memory/no-persistence** problem Pundit's **Supabase** layer removes.

---

## A. Analysis & simulation — the headline asks (HIGH value, mostly NEW)

| # | Feature | Asked by | Pundit status | Notes |
|---|---|---|---|---|
| **A1** | **Per-match prediction distribution + what-if.** Open a match (e.g. England–Croatia), enter a hypothetical score, instantly see how many players land 3s vs 5s. | Milo | **NEW** | Extends Game-detail (MOBILE-UX §3.5, already lists all players' picks). Add live recompute over a hypothetical result — `scoreOne` per player, tally by tier. |
| **A2** | **"What-If" future simulator.** Set future match results and see resulting standings / whether you can still catch up. | Ghassan, Milo | **NEW — flagship** | A Simulation screen running `scoreOne`/`buildStandings` over a hypothetical `results` overlay. Competitive parity with V34's Simulation tab **+** Pundit's dynamic-dashboard wedge. |
| **A3** | **Dynamic future-prediction analysis** — "great after games happen, limited at analyzing future preds." Reframe the board as forward-looking, not just a post-game review. | Milo | **NEW** | Same engine as A1/A2; the board should answer "what's still possible," not only "what happened." |

> Quote — Milo: *"I cannot go to England vs Croatia and put 1-1 and see how many 3s and 5s are there… it gives you the view of things after they happen in a great way, but it's limited in analyzing future preds."*
> Quote — Ghassan: *"add a 'What If' option for future game scores, so you can see whether you still have a chance to catch up."*

---

## B. Match browsing (PARTIAL / NEW)

| # | Feature | Asked by | Pundit status | Notes |
|---|---|---|---|---|
| **B1** | **Split Matches into Previous / Today / Future** sections instead of one long scroll. | Milo, Rita | **PARTIAL** | Games tab already has All/Scored/Upcoming chips (MOBILE-UX §3.4). Add an explicit **Today** group + clean 3-way sectioning. |
| **B2** | **Knockout brackets** view/tab. | Milo | **NEW** | Bracket screen for the KO stage — the games already exist in config; render as a bracket. |

---

## C. Onboarding & navigation (mostly PLANNED — validates our IA)

| # | Feature | Asked by | Pundit status | Notes |
|---|---|---|---|---|
| **C1** | **Welcome / landing page** on first open — intro + Rules button + an "enter" CTA; something that welcomes you. | Rita | **PLANNED** | MOBILE-UX §3.1 Welcome/auth screen. Validated. |
| **C2** | **Predictions: empty "select a player" state** before showing data; let users set which player *they* are (V34 mislabels "You: Fadi C" before selection). | Rita | **PLANNED-ish** | MOBILE-UX My Picks defaults to *you* via auth identity. Add an explicit **claim-your-player** step on join so the identity is right and the empty state is clear. |
| **C3** | **Compact bottom nav** so all tabs fit on mobile (V34's 7 tabs need landscape). | Elie | **SOLVED** | Pundit consolidated to **4 tabs** (MOBILE-UX §2). Direct validation of our IA cut. |

> Quote — Elie: *"the screen is not wide enough for all 7 tabs at the bottom. You will need to flip the phone to landscape."*
> Quote — Rita: *"maybe there could be a landing page… with an introduction and buttons that show the rules and then the option to move forward."*

---

## D. Visual & clarity polish (NEW, cheap)

| # | Feature | Asked by | Pundit status | Notes |
|---|---|---|---|---|
| **D1** | **Team flags** in Matches for visual scanning. | Rita, Elie | **NEW** | Add flag assets to `GameRow`. |
| **D2** | **Bigger / more intuitive expand arrows** — "anywhere you see a small arrow it expands," but it's not obvious. | Rita | **PLANNED** | MOBILE-UX flagged the arrow affordance; use clear chevrons / disclosure rows. |
| **D3** | **Per-page title + one-line description** of what each page shows (V34 pages all just say "World Cup"). | Rita | **NEW** | Easy — add a screen header + subtitle to each tab. |

---

## E. Data integrity (PLANNED — validates persistence)

| # | Feature | Asked by | Pundit status | Notes |
|---|---|---|---|---|
| **E1** | **Manual bonus points must display + sync reliably.** Ghassan's +1 adjustment showed 15 vs actual 16 until a manual refresh. | Ghassan, Elie | **PLANNED** | Pundit's `scoring.adjustments` (manual bonuses) + **Supabase realtime** fixes exactly this. The bug is the in-memory/refresh problem Pundit's persistence Must (MVP-PLAN §1) removes — adjustments propagate live, no refresh. |

> Quote — Ghassan: *"My actual score is 16 … one point adjusted by Fadi not reflecting … in the app showing 15."*

---

## Note — "FSC Cup" sub-competition

V34 has an **FSC Cup** tab (a sub-competition within the group's setup). In Pundit's multi-tenant / config-as-data model this is just **another competition config** — no engine change. Track as a **COULD**: a tenant can run multiple linked competitions.

---

## Summary — counts

- **12 distinct feature requests** + the FSC Cup note, from **5 contributors** (Milo, Rita, Ghassan, Elie, + Fadi context).
- **Tags:** NEW ×6 (A1, A2, A3, B2, D1, D3) · PARTIAL ×1 (B1) · PLANNED ×4 (C1, C2, D2, E1) · SOLVED ×1 (C3).
- **Highest leverage:** A1 + A2 (what-if / simulation) — a flagship engine feature every tenant pool inherits, directly answering both the loudest beta asks and the `MARKET.md` differentiation gap.
