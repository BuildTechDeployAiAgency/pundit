# Pundit — Brand Book

> **Pundit runs sports prediction pools under any group's own house rules.** Pick the scores. Call the upsets. Win the bragging rights.
> The product brand is **"Pundit"** — a real product, not a personal app. No personal names appear anywhere in the brand.

Version 1.0 · Owner: Design / Brand · Status: Foundational (MVP)

---

## 1. Brand Strategy

### Positioning statement
**For** friends, coworkers, and fan communities who run prediction pools, **Pundit** is the prediction-pool app that **lets any group play by its own house rules** — generic engine, any sport, any custom scoring — **unlike** rigid single-sport bracket apps **because** in Pundit a pool is *data, not code*: the scoring, bonuses, and prizes are yours to define.

### Brand personality (5 adjectives)
1. **Confident** — we speak with the certainty of someone who calls the result before kickoff.
2. **Sharp** — clever, quick, a little cheeky; built for people who love being *right*.
3. **Social** — the pool is the point. Rivalry, banter, and bragging rights drive everything.
4. **Trustworthy** — real scores, transparent rules, money on the line. The math is never in question.
5. **Energetic** — sports-arena momentum: live, kinetic, alive when results drop.

### Voice & tone
Pundit talks like the most fun, most informed person in the group chat — confident and playful, never arrogant, never dry. Stadium energy, not gambling-ad hype. We celebrate the call, ribbing losers good-naturedly while staying scrupulously honest about scores and money.

| Trait | We are | We are not |
|---|---|---|
| Confident | "Called it." | "You might possibly be in the lead, maybe." |
| Playful | "Brutal week. The bracket has no mercy." | Snarky, mean, or mocking a *person* |
| Clear | "You earned 3 pts: exact score on Brazil–Croatia." | Vague: "Points updated." |
| Trustworthy | "Final: 2–1 after ET. Knockout point awarded." | Overpromising: "Guaranteed to win!" |

**Do**
- Lead with the result and the bragging right: *"Dead-on. +3."*
- Use sports-native verbs: call, predict, nail, upset, clutch, comeback.
- Keep score/money language exact and neutral. Numbers are sacred.
- Be brief. A pundit doesn't ramble.

**Don't**
- Don't gamble-bro it ("BET BIG", "lock of the century"). Pundit is skill + fun, not a sportsbook.
- Don't shame players. Banter is about the *call*, never the person.
- Don't bury the lede in jargon. A first-timer should follow every message.
- Don't reference any individual's name as if it were the brand.

### Target audience
- **Primary — The Commissioner.** The friend who already runs the group's pool on a spreadsheet. Organized, competitive, wants custom rules without building software. Pundit is their commissioner-in-a-box.
- **Secondary — The Players.** Casual-to-avid sports fans (22–45) who join for the social rivalry. They want it dead-simple: predict, see the board, talk trash.
- **Context.** Friend groups, office pools, fan Discords/WhatsApps. Mobile-first, seasonal spikes around major tournaments (World Cup, playoffs, March Madness-style events).

---

## 2. Logo

### Mark concept
A **"pundit" is the expert who calls the result before it happens** — and lands it. The mark fuses three ideas into one geometric monogram:

- **The letter "P"** — the brand initial; the bowl of the P is repurposed as…
- **A target / bullseye** — the prediction, dead-center;
- **An arrow striking the center** — the call *landing*. The expert nailed it.

It says *accurate prediction* in a single glyph, works at app-icon size, and is sport-agnostic (no ball, no single-league signal) so it scales across any sport a pool runs.

### Asset files (`docs/brand/`)
| File | What it is | Use | Source |
|---|---|---|---|
| `logo-master-mark.svg` | **Primary mark** — hand-authored, production-clean P+target+arrow | App, favicon, anywhere the mark stands alone | Hand-authored SVG |
| `logo-lockup-horizontal.svg` | **Horizontal lockup** — mark + "Pundit" wordmark | Headers, marketing, README | Hand-authored SVG |
| `logo-concept-01-target-p.svg` | Concept: P-bowl as concentric target | Exploration / alt direction | Recraft 4.1 (Higgsfield) |
| `logo-concept-02-bubble-call.svg` | Concept: speech bubble + prediction check/arrow ("the call") | Exploration | Recraft 4.1 (Higgsfield) |
| `logo-concept-03-bracket-p.svg` | Concept: tournament bracket forming a P | Exploration | Recraft 4.1 (Higgsfield) |
| `logo-concept-04-podium-p.svg` | Concept: P-stem as rising podium/bar chart + crown | Exploration | Recraft 4.1 (Higgsfield) |
| `app-icon-candidate-01.png` | **App icon candidate**, 2048×2048, violet→navy gradient, P-target-arrow | iOS/Android store icon base | Recraft 4.1 (Higgsfield) |
| `*.svg.png` | Quick-Look renders of the SVGs for preview | Reference only | qlmanage |

**Recommended primary logo:** `logo-master-mark.svg` (mark) + `logo-lockup-horizontal.svg` (lockup). Concept 01 and the app-icon candidate share its DNA — the system is coherent across all of them.

### Logo usage rules
- **Clear space:** keep padding ≥ the height of the bullseye on all sides.
- **Min size:** mark no smaller than 24×24px; below that, drop the arrow detail (icon simplifies to P+dot).
- **Backgrounds:** mark is built for the dark brand bg (`#0a0e1a`). On light surfaces, keep the violet gradient and swap the off-white inner pip to `#0a0e1a`.
- **Don't:** recolor the violet to off-brand hues, add drop shadows beyond the icon's built-in depth, stretch, rotate, or place the wordmark in a font other than the display face.

---

## 3. Color Palette (dark-mode-first)

Sports app → **dark by default**. The deep navy lets violet and cyan act as "stadium lights." Semantic colors map to the scoring reality: green = you nailed it, red = missed, amber = partial/pending.

### Core
| Token | Hex | Role |
|---|---|---|
| `--color-bg` | `#0a0e1a` | App background (near-black navy) |
| `--color-surface` | `#111827` | Cards, sheets, raised panels |
| `--color-surface-2` | `#1e293b` | Inputs, inactive tabs, dividers-on-dark |
| `--color-border` | `#334155` | Hairlines, card borders |
| `--color-text` | `#e2e8f0` | Primary text |
| `--color-text-muted` | `#94a3b8` | Secondary text, metadata |
| `--color-text-subtle` | `#64748b` | Tertiary, captions, placeholders |

### Brand
| Token | Hex | Role |
|---|---|---|
| `--color-primary` | `#8b5cf6` | **Primary violet** — brand, primary buttons, active tab, links |
| `--color-primary-strong` | `#7c3aed` | Pressed/hover, gradient end |
| `--color-primary-soft` | `#a78bfa` | Gradient start, highlights on dark, icon fills |
| `--color-accent` | `#22d3ee` | **Cyan accent** — the "bullseye"/highlight; data viz, streaks, focus |
| `--color-accent-strong` | `#06b6d4` | Accent pressed, secondary data series |

### Semantic
| Token | Hex | Role |
|---|---|---|
| `--color-positive` | `#22c55e` | Exact hit, correct result, points gained, "up" movement |
| `--color-negative` | `#ef4444` | Missed prediction, eliminations, "down" movement |
| `--color-warning` | `#f59e0b` | Pending result, partial credit, deadline soon |
| `--color-info` | `#38bdf8` | Neutral info, tips, live indicators |

### Signature gradients
| Token | Value | Role |
|---|---|---|
| `--gradient-brand` | `linear-gradient(135deg, #a78bfa, #7c3aed)` | Logo mark, hero, primary CTAs |
| `--gradient-icon-bg` | `radial-gradient(circle, #1e1b4b, #0a0e1a)` | App-icon backdrop, splash |
| `--gradient-highlight` | `linear-gradient(135deg, #8b5cf6, #22d3ee)` | "You" card, winning streaks, podium #1 |

**Usage notes**
- Violet is the *brand*; cyan is the *spark*. Roughly 1 cyan accent per view — overusing cyan kills its punch.
- Semantic green/red carry meaning only — never use them decoratively (a green chip must mean "correct").
- The current app already uses `#0a0e1a` / `#8b5cf6`; this palette extends that lineage rather than replacing it, and adds cyan + a full semantic + neutral ramp so the Mobile UX team has tokens for every surface.

### Copy-paste tokens
```css
:root {
  /* Core */
  --color-bg: #0a0e1a;
  --color-surface: #111827;
  --color-surface-2: #1e293b;
  --color-border: #334155;
  --color-text: #e2e8f0;
  --color-text-muted: #94a3b8;
  --color-text-subtle: #64748b;
  /* Brand */
  --color-primary: #8b5cf6;
  --color-primary-strong: #7c3aed;
  --color-primary-soft: #a78bfa;
  --color-accent: #22d3ee;
  --color-accent-strong: #06b6d4;
  /* Semantic */
  --color-positive: #22c55e;
  --color-negative: #ef4444;
  --color-warning: #f59e0b;
  --color-info: #38bdf8;
  /* Gradients */
  --gradient-brand: linear-gradient(135deg, #a78bfa, #7c3aed);
  --gradient-icon-bg: radial-gradient(circle, #1e1b4b, #0a0e1a);
  --gradient-highlight: linear-gradient(135deg, #8b5cf6, #22d3ee);
}
```

```ts
// theme.ts — Expo / React Native friendly (no CSS vars at runtime)
export const colors = {
  bg: '#0a0e1a',
  surface: '#111827',
  surface2: '#1e293b',
  border: '#334155',
  text: '#e2e8f0',
  textMuted: '#94a3b8',
  textSubtle: '#64748b',
  primary: '#8b5cf6',
  primaryStrong: '#7c3aed',
  primarySoft: '#a78bfa',
  accent: '#22d3ee',
  accentStrong: '#06b6d4',
  positive: '#22c55e',
  negative: '#ef4444',
  warning: '#f59e0b',
  info: '#38bdf8',
} as const;

// Gradients via expo-linear-gradient:
export const gradients = {
  brand: ['#a78bfa', '#7c3aed'],
  iconBg: ['#1e1b4b', '#0a0e1a'],
  highlight: ['#8b5cf6', '#22d3ee'],
} as const;
```

---

## 4. Typography

A two-face system that pairs a geometric display face (confidence, sports energy) with a workhorse UI face (legible scoreboards, dense tables). Both are free, on Google Fonts, and ship with Expo via `@expo-google-fonts`.

| Role | Font | Why |
|---|---|---|
| **Display / wordmark / headings** | **Space Grotesk** | Geometric, slightly mechanical, modern sports-tech feel. Distinctive at large sizes — gives the wordmark its character. |
| **Body / UI / numbers** | **Inter** | The clearest UI sans available; superb at small sizes and in tables. Tabular figures keep scores/standings aligned. |
| **Numeric emphasis** (optional) | **Inter** with `font-variant-numeric: tabular-nums` | Scores, points, ranks must align in columns. Always tabular. |

> Fallback stack: `'Space Grotesk', 'Inter', system-ui, -apple-system, sans-serif`.
> Expo install: `npx expo install @expo-google-fonts/space-grotesk @expo-google-fonts/inter expo-font`.

### Type scale (mobile-first, 4pt-ish rhythm)
| Token | Size / Line | Weight | Font | Use |
|---|---|---|---|---|
| `display` | 34 / 40 | 700 | Space Grotesk | Screen hero, pool name |
| `h1` | 28 / 34 | 700 | Space Grotesk | Section titles |
| `h2` | 22 / 28 | 600 | Space Grotesk | Card titles, tab headers |
| `h3` | 18 / 24 | 600 | Inter | Subheads, list group labels |
| `body` | 16 / 24 | 400 | Inter | Default text |
| `body-strong` | 16 / 24 | 600 | Inter | Emphasis, names |
| `caption` | 13 / 18 | 400 | Inter | Metadata, timestamps |
| `overline` | 11 / 16 | 700 · +1 tracking · UPPERCASE | Inter | Labels ("YOU", "GROUP A") |
| `stat` | 24 / 28 | 700 · tabular-nums | Inter | Points, scores, ranks |

### Copy-paste type tokens
```ts
// typography.ts — Expo / React Native
export const fonts = {
  display: 'SpaceGrotesk_700Bold',
  displaySemibold: 'SpaceGrotesk_600SemiBold',
  body: 'Inter_400Regular',
  bodyStrong: 'Inter_600SemiBold',
  bodyBold: 'Inter_700Bold',
} as const;

export const type = {
  display:     { fontFamily: fonts.display,         fontSize: 34, lineHeight: 40 },
  h1:          { fontFamily: fonts.display,         fontSize: 28, lineHeight: 34 },
  h2:          { fontFamily: fonts.displaySemibold, fontSize: 22, lineHeight: 28 },
  h3:          { fontFamily: fonts.bodyStrong,      fontSize: 18, lineHeight: 24 },
  body:        { fontFamily: fonts.body,            fontSize: 16, lineHeight: 24 },
  bodyStrong:  { fontFamily: fonts.bodyStrong,      fontSize: 16, lineHeight: 24 },
  caption:     { fontFamily: fonts.body,            fontSize: 13, lineHeight: 18 },
  overline:    { fontFamily: fonts.bodyBold,        fontSize: 11, lineHeight: 16, letterSpacing: 1, textTransform: 'uppercase' as const },
  stat:        { fontFamily: fonts.bodyBold,        fontSize: 24, lineHeight: 28, fontVariant: ['tabular-nums'] as const },
} as const;
```

---

## 5. App Icon

**Concept:** the P-as-target with the prediction arrow striking dead-center, on a deep navy→violet radial gradient — the brand mark made tactile and glowing for the home screen.

- **Candidate file:** `app-icon-candidate-01.png` (2048×2048; downscale to 1024×1024 for store submission).
- **Backdrop:** `--gradient-icon-bg` (`#1e1b4b` → `#0a0e1a`) so the violet mark glows.
- **Production notes:**
  - iOS uses a full-bleed square (system applies the squircle mask) — keep the mark within the central ~80% safe area. The current candidate already centers with margin.
  - Android adaptive icon: supply the **mark only** on a separate transparent foreground layer over a solid `#0a0e1a` (or the radial-gradient) background layer. `logo-master-mark.svg` is the foreground source.
  - A flat vector alternative can be exported from `logo-master-mark.svg` over `--gradient-icon-bg` if a crisper, non-photographic icon is preferred.

---

## 6. Taglines & Naming

### Tagline candidates
1. **"Call it."** — short, confident, sports-native. The whole brand in two words.
2. **"Your pool. Your rules."** — leads with the core differentiator (custom house rules).
3. **"Predict. Compete. Brag."** — the full loop, social payoff last.
4. **"Where bragging rights are earned."** — positions the prize as status, not just money.
5. **"Everyone's a pundit."** — inclusive, playful, ties the name to the player.

**Lead recommendation:** **"Call it."** as the primary tagline (punchy, ownable), with **"Your pool. Your rules."** as the explanatory sub-line in marketing where the differentiator needs spelling out.

### Naming sanity check — "Pundit"
- **Connotation:** a pundit is a recognized **expert who comments on and predicts** outcomes — sports pundits are a beloved fixture of fan culture. Perfectly on-theme: the app makes *every* player the pundit. Strong, positive, instantly intuitive.
- **Tone:** confident and a touch cheeky (pundits are famous for bold calls) — matches the brand personality.
- **Watch-outs:** "pundit" also has a political-commentary sense; our sports + prediction framing disambiguates immediately, so low risk. The word is common, so the standalone `.com` and exact-match handles are likely taken — plan for a qualifier (e.g. `getpundit`, `playpundit`, `pundit.app`) for domain/handles. This is a naming-availability note, not a brand-strength concern.
- **Verdict:** **Keep "Pundit."** It's memorable, meaningful, sport-agnostic, and the mark concept (expert hitting the bullseye) flows directly from it.

---

## Appendix — asset provenance
- **Image generation:** nano-banana (Gemini) was attempted first but its image endpoint returned 404 (deprecated model), so generation fell back to **Higgsfield → Recraft 4.1** (`vector` model for the four concept logos, `utility` for the app icon). All four concept files returned as true scalable **SVG**.
- **Hand-authored:** `logo-master-mark.svg` and `logo-lockup-horizontal.svg` were authored directly so there is a production-clean, fully-controlled master logo independent of any generator. Verified by rendering to PNG with `qlmanage`.
- All assets live in `docs/brand/`.
