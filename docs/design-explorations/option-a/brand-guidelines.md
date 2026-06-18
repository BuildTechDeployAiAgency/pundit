# Pundit — Brand Guidelines (Option A: "The Call Sheet")

> **Thesis:** A pundit is someone who *makes the call* — commits a scoreline in writing, out loud, before kickoff, then is held to it. Pundit the product is the ledger that records every call and settles the score. The brand is **on the record**: ink, paper, and a stamp.

This direction deliberately walks away from the inherited dark-violet/cyan "fantasy-tech" palette. Violet reads generic; it could front any analytics SaaS. The call-sheet identity is specific to *this* product's one true act — putting a prediction on the record and living with it.

---

## 1. Palette — 5 named roles

| Role | Name | Hex | Use |
|------|------|-----|-----|
| Ink | `--ink` | `#16181D` | Primary text on paper; dark "chalkboard" section backgrounds. A warm near-black, never pure `#000`. |
| Paper | `--paper` | `#F2EDE4` | Default page background. A warm, slightly *grey* bone — intentionally cooler/dustier than the `#F4F1EA` AI-cream cliché. |
| The Call | `--coral` | `#FF5436` | The single hot accent. The colour of a marker on a scoresheet. Reserved for the act of calling: CTAs, the LOCKED stamp, "your" highlighted row, exact-score hits. Use sparingly — it only means something because it's rare. |
| Settled | `--mint` | `#1FB58F` | Positive points / correct outcomes / standings movement up. The "the data agreed with you" colour. |
| Slate | `--slate` | `#5B6270` | Utility text: data labels, captions, metadata, table headers, muted UI. |

Supporting tints (derived, not new roles): `--paper-2 #E8E1D4` (card insets, table zebra), `--ink-2 #2A2D35` (raised dark surfaces), `--hairline rgba(22,24,29,.14)` (rules/dividers).

**Contrast:** Ink-on-paper and paper-on-ink both clear AA for body. Coral is used for large/bold type and fills, with ink or paper text on top — never coral text on paper at body size.

---

## 2. Typography — three roles, three voices

Loaded from Google Fonts.

- **Display — `Bricolage Grotesque`** (700/800). An opinionated humanist grotesque with slightly irregular, hand-cut proportions. Carries the swagger of a confident pundit. Used large, tight, and with restraint — headlines and section openers only.
- **Body — `Inter`** (400/500/600). Neutral, legible, modern. Does the explaining.
- **Data / Utility — `Geist Mono`** (400/500/600). The ledger voice. **Every scoreline, point total, player row, rank, and metadata label is monospaced.** This is the personality of the system: data looks *recorded*, tabular, on-the-record. The mono/grotesque pairing — not Space Grotesk + Inter — is what makes the brand legible at a glance.

**Type scale (desktop):** Display 76 / 52 / 34 · Body 18 / 16 / 14 · Mono 15 / 13 / 11 (uppercase, +0.08em tracking for labels).

---

## 3. Layout concept

Editorial split between two worlds:
- **Dark "chalkboard"** sections (ink background) — the hero and the stadium-noise moments. This is where the call gets *made*.
- **Light "ledger" sections** (paper background) — the standings, the rules, the product. This is where the call gets *settled*.

Content sits on a generous 12-column grid with wide margins; data tables break the margin to feel like a real printed results sheet. No drop shadows for depth — depth comes from the ink/paper contrast and hairline rules, like print.

```
┌────────────────────────────────────────────┐
│ PUNDIT          Pools  How it works  ▸ Start│  ink nav
├────────────────────────────────────────────┤
│  CHALKBOARD (ink)                           │
│   Everyone has an opinion.        ┌────────┐│
│   Pundits put it       BRA 2–1 MAR│ LOCKED ││  ← signature
│   on the record.       Diogo  +5pts└───╲────┘│     stamped slip
│   [ Start a pool ]  [ See how scoring works ]│
├────────────────────────────────────────────┤
│  LEDGER (paper)                             │
│   Sample standings card   │  Sample match   │
│   ▸ 1  Fadi C   142  mono │  prediction row  │
│   ▸ 2  Diogo    138  mono │  with LOCKED chip │
└────────────────────────────────────────────┘
```

---

## 4. Signature element — **the LOCKED stamp**

A prediction rendered as a *committed slip*: the matchup and scoreline in mono, overprinted with a slightly-rotated **`LOCKED`** rubber-stamp seal in coral with a double-rule border. It's the visual proof of the brand promise — you said it, it's on the record, no take-backs. It appears once in the hero (large) and as a small inline chip in the product preview. Everything else on the page stays quiet so this is the thing people remember.

---

## 5. Voice & tone

Confident, dry, sporting. Talks like the friend in the group chat who actually called the upset — never like a betting ad, never hype-y. Plain verbs, sentence case, the occasional needle.

## 6. Sample UI copy

- Hero: **"Everyone has an opinion. Pundits put it on the record."**
- CTA: **"Start a pool"** / secondary **"See how scoring works"**
- Locked-prediction toast: **"Locked. No take-backs."**
- Empty leaderboard: **"No calls yet. First prediction sets the board."**
- Scoring row, exact hit: **"Called it — exact score. +5"**
