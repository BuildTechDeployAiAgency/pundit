# Pundit — Market & Feature Strategy

*Research-backed market overview, competitor analysis, user-insight synthesis, differentiation thesis, positioning, MoSCoW feature backlog, and monetization options for **Pundit** — a configurable sports-prediction-pool app ("a pool is data, not code") shipping to web, iOS, and Android.*

**Compiled:** June 2026. Evidence drawn from scraped App Store reviews (real, quoted), Reddit/forum sentiment, and competitor sites/market reports. A full **scrape-success-vs-fallback log** is at the end — no silent gaps.

---

## 0. Executive summary

The sports-pool world splits into three camps, and **none of them do what Pundit does**:

1. **Real-money DFS / prediction apps** (Sleeper, Splash, Dabble, Underdog) — fixed game formats, geo-restricted, KYC-gated, and drowning in withdrawal/"scam" complaints. They are gambling products, not pool-hosting products.
2. **Free social pool hosts** (RunYourPool, OfficeFootballPool, OfficePools, ESPN, Yahoo) — fixed formats, and the leading ones are now consolidated under one company (**Splash Inc.**) that is migrating them onto a hated new platform and bolting on surprise fees.
3. **Money-collection utilities** (LeagueSafe) — hold the cash, but run no game.

**The unmet need, stated by users in their own words, is a generic, configurable house-rules engine** that any group can mould to its own scoring, bonuses, and prize logic — with frictionless joining and transparent (ideally free) money tracking. People want this so badly they are *building their own apps* to get it. That is exactly Pundit's thesis. The 2026 World Cup on home soil — projected the largest betting/pool event in history — is the demand wave to ride.

---

## 1. Market overview — size, trend, why now

### The category is large and habitual
- **~85 million** fantasy-sports players in the US & Canada (FSGA, the industry body, describes itself as "the voice for 85 million fantasy sports players in the United States and Canada"). [thefsga.org](https://thefsga.org/)
- US fantasy players reached **50.4 million** as of 2022. [Statista](https://www.statista.com/topics/10895/fantasy-sports-in-the-us/)
- Global fantasy-sports market estimates vary widely by firm (treat as a directional range, not a point figure):
  - Grand View Research: **$24.85B (2024)**, 15.2% CAGR 2025–2030. [grandviewresearch.com](https://www.grandviewresearch.com/industry-analysis/fantasy-sports-market-report)
  - Mordor Intelligence: **$37.28B (2025) → $42.37B (2026)**. [mordorintelligence.com](https://www.mordorintelligence.com/industry-reports/fantasy-sports-market)
  - Precedence Research: **$38.50B (2025) → $137.81B by 2035**. [precedenceresearch.com](https://www.precedenceresearch.com/fantasy-sports-market)

### Office pools & brackets are a mass behaviour
- **March Madness:** the American Gaming Association estimated Americans would legally wager **$3.3B** on the 2025 men's & women's tournaments (up from $3.1B in 2024); historically ~**68M Americans** participate in bracket/pool activity. [AGA 2025](https://www.americangaming.org/americans-to-legally-wager-3-3-billion-on-march-madness-nearly-half-of-digital-sports-betting-ads-now-come-from-prediction-market-platforms/), [AGA 68M](https://www.americangaming.org/68-million-americans-to-wager-on-march-madness/)
- **Super Bowl:** record **$1.39B** legally wagered on Super Bowl LIX (2025), with squares/pools layered informally on top. [AGA](https://www.americangaming.org/americans-to-wager-estimated-1-39-billion-on-super-bowl-lix/)

### Prediction markets have gone mainstream — the cultural tailwind
- Prediction-market trading volume rose from under **$5B/month (mid-2025)** to nearly **$24B in April 2026**. [Pew Research](https://www.pewresearch.org/short-reads/2026/05/27/trading-volume-on-prediction-markets-has-soared-in-recent-months/)
- **Kalshi** went from a $2B to a **$22B valuation** in ~9 months as weekly volume topped $1B. [WSJ](https://www.wsj.com/finance/prediction-market-kalshi-hits-2-billion-valuation-in-new-funding-round-2d0c8b4c)
- Social-DFS startups are minting unicorns on copy-picks-and-banter mechanics: **Underdog** valued at **$1.23B** with ~**$500M** projected 2025 revenue. [Axios](https://www.axios.com/2025/03/26/scoop-sports-betting-app-underdog-now-valued-at-12-billion)

### Why now — the World Cup 2026 catalyst
- Global wagers on the 2026 World Cup could **top $50 billion**, up from ~$35B in 2022. [CNBC/Macquarie](https://www.cnbc.com/2026/06/10/the-world-cup-will-likely-be-the-biggest-gambling-event-in-history.html)
- H2 Gambling Capital projects **~$60B global handle**, ~**$5.7B from the North American hosts** (US/Canada/Mexico). [Yahoo/H2](https://sports.yahoo.com/articles/h2-projects-60-billion-global-123900212.html)
- There is a visible **2025–26 indie-builder gold rush** around World Cup pools — dozens of "I built a World Cup pick'em / prediction pool app" posts across r/SideProject, r/webdev, r/iosapps, r/sportsanalytics — confirming acute, unmet demand for exactly Pundit's category. e.g. [r/SideProject](https://www.reddit.com/r/SideProject/comments/1to792x/i_built_a_web_app_to_run_world_cup_prediction/)
- A real Sleeper reviewer, unprompted: *"Too bad they don't have a World Cup option!! Or a create your own. My friends and I bet on all kinds of things."* (App Store, 2026-06-01)

**Why-now in one line:** a huge, habitual pool-playing audience + mainstreamed prediction culture + the biggest pool event in history (WC 2026 on US soil) + an incumbent (Splash Inc.) actively alienating its base = a wide-open window for a configurable, friendly, fairly-priced pool platform.

---

## 2. Competitor matrix

**Key structural finding:** **Splash Inc. (formerly BetterPool) acquired RunYourPool and OfficeFootballPool in June 2023** and is unifying them under the Splash Sports brand while pushing toward real-money play. So three of the "competitors" below are effectively **one consolidated incumbent**. [PRNewswire](https://www.prnewswire.com/news-releases/splash-inc-announces-acquisition-of-runyourpool-and-officefootballpool-launches-splash-sports-peer-to-peer-real-money-gaming-platform-301841949.html)

| App | Class | Platforms | Positioning | Pricing / monetization | What they DON'T do (gap for Pundit) |
|---|---|---|---|---|---|
| **Sleeper** | Real-money DFS + free fantasy | iOS, Android, web | "The #1 sports super app" — fantasy + picks + survivor + chat | Free fantasy; DFS entry fees w/ deposit-match promos. ~$400M valuation, 3M+ users. [FOS](https://frontofficesports.com/sleeper-more-than-quadruples-valuation-to-400m/) | No arbitrary custom scoring/house rules per pool; real-money geo-restricted; not a neutral host for "any group's rules" |
| **Splash Sports** *(+RYP +OFP)* | Real-money P2P gaming | iOS, Android, web | "Home of peer-to-peer gaming — play your friends, not the house" | Free to create; **% service fee on entry fees** (rate unpublished); auto collection + payout. 6.5M+ users claimed; $14.5M Series B (Oct 2025). [splashsports.com](https://splashsports.com/), [SBC](https://sbcamericas.com/2025/10/07/splash-sports-14m-series-b-fund-round/) | Fixed format menu (Survivor/Pick'em/Tiers); real-money only → geo-restricted, KYC; **the OFP-migration backlash is severe** (see §3) |
| **Dabble** | Real-money DFS | iOS, Android | "Real-money Pick'em with a twist" — social DFS, copy-picks, banter | Real-money entry fees; promos ("Play $5, get $20.26"); Copy-Cash pays creators $0.05/copy. 4M+ users, $3B+ paid out. [dabble.com](https://www.dabble.com/) | No group pools / commissioner config / custom scoring; geo-restricted |
| **RunYourPool** *(Splash Inc.)* | Free social host → funneled to real-money | web, iOS, Android | "Premier sports pool host" — 11 sports, ~42 game types | **Flat host fee, doesn't touch the pot.** NCAA tiers: ≤10 entries **$15**; 11–50 **$1.25/entry**; 51–200 **$1.00**; 201–500 **$0.75**; 500+ **$0.50**. [RYP fees](https://www.runyourpool.com/march_madness_fees.cfm) | Customization is within preset game types, not a generic config engine; **hidden-fee bait-and-switch is its #1 complaint** (see §3) |
| **OfficeFootballPool** *(Splash Inc.)* | Free social host | web, app | Long-running NFL/golf pool host | Per-participant host fees; now merged into Splash platform | Migrated onto Splash's disliked UI; legacy power-user features lost |
| **OfficePools** | Free-to-members host + paid commissioner tiers + ads | web, iOS, Android | Fantasy/pool manager (hockey-heavy, Canada) | **Only commissioner pays:** Standard ≤50 teams **$25** · Premium ≤150 **$75** · Platinum ≤400 **$200**. Ad-free is a $200 upsell. Does NOT collect/pay the pot. [pricing](https://www.officepools.com/fantasy-hockey-plan?type=Box) | Customization bounded by their fantasy formats; ads in cheaper tiers; not real-money |
| **ESPN** (Tournament Challenge / Pigskin) | Free sponsored sweepstakes | web, iOS | ESPN-branded bracket & pick'em challenges | **Free; ESPN funds prizes** (e.g. "$370K across bracket games"). Monetized via ads/engagement. [App Store](https://apps.apple.com/us/app/espn-tournament-challenge/id359891723) | ESPN-run, fixed-format; no custom rules; prizes are ESPN's, not the group's pot |
| **Yahoo Fantasy** (Survival / Pick'em) | Free pools + paid data subscription | web, iOS, Android | Mass-market fantasy + free contest games | Core free (sweepstakes prizes); **Fantasy Plus** ~$48.99 first-yr promo (~$119/yr standard). [Yahoo](https://sports.yahoo.com/fantasy/article/the-yahoo-fantasy-plus-benefits-program-is-here-see-whats-inside-142137328.html) | Fixed Yahoo formats; no arbitrary house rules; prizes are sweepstakes not group pots |
| **Underdog Fantasy** | Real-money DFS + emerging sportsbook | iOS, Android, web | Social DFS — Higher/Lower Pick'em, Rivals, Best Ball | Real-money entry fees; "Play $5, get $50." $1.23B valuation, ~$500M 2025 rev. [Axios](https://www.axios.com/2025/03/26/scoop-sports-betting-app-underdog-now-valued-at-12-billion) | No group-hosted custom pools/commissioner rules; geo-restricted |
| **LeagueSafe** | Money-collection / escrow utility | web | "Online solution for fantasy entry fees" — trusted escrow | Free e-check pay-in; **payout fees $3 (e-check) / $4 (mailed) / $5 (transfer)**; $10 late fee. [fees](https://help.leaguesafe.com/hc/en-us/articles/217117406-What-are-the-fees-on-LeagueSafe) | No scoring engine, no gameplay, no standings — solves only "who holds the cash" |

**Note on "Pool Party":** there is **no single dominant sports-pool app by that exact name** — it's a name collision (a niche IG-promoted tool, the unrelated "Pick'em Party" iOS app, GamePool "Football Pool & Party", and enterprise software poolparty.biz). Recommend dropping it as a named competitor; the relevant long-tail comparables are small free hosts (WagerLab, Pool Tracker, OfficePoolStop, Gridiron Games) — a fragmented tail a polished configurable platform could consolidate.

---

## 3. User-insight synthesis — pain points & unmet needs

Evidence below is from **real scraped App Store reviews** (quoted verbatim, dated) and Reddit. Themes are split by persona: **C** = commissioner/host, **P** = player.

### Theme A — The "free" bait-and-switch enrages hosts *(C)* — RunYourPool's signature wound
This is the single loudest complaint in the RYP review corpus and the clearest opening for Pundit.
- *"APP IS NOT FREE!!!! This app is a total scam. There's no mention of fees during sign-up… You lose access to your pool until you make payment."* — RYP App Store, 2025-03-21
- *"the app doesn't work when there's high volume around the start of March Madness. Then they hold your bracket hostage after the first day of games, demanding $70 even though you selected the free version. Classic bait and switch"* — RYP, 2025-03-22
- *"If my friends and I have a pool for entertainment only, why do we have to pay a $20 fee?"* — RYP, 2024-09-22
- *"They waited until day 2 of March Madness to lock the entire pool until the commissioner paid $16.25. Pretty deceptive. Recommend ESPN or Yahoo over this."* — RYP, 2024-03-22
- Reddit echo: *"Most of the other platforms that have an app and are easy to use cost approx $200 for 200 entries — like RunYourPool or Gridiron Games."* — [r/fantasyfootball](https://www.reddit.com/r/fantasyfootball/comments/1m6pidi/survivor_pool_platform/)

**Implication:** a transparent, genuinely-free-to-host social tier is a direct competitive wedge. Surprise per-entry fees are a felt grievance with a paper trail.

### Theme B — Collecting money & chasing non-payers is the #1 commissioner headache *(C)*
- *"Its a pain in the ass setting things up, chasing people for money, covering the occasional buy in from a player who won't pay…"* — [r/Fantasy_Football](https://www.reddit.com/r/Fantasy_Football/comments/1q0o73f/commissioner_collecting_a_fee_for_running_things/)
- *"It's probably 10 hours a year just reminding people and collecting money."* — [r/DynastyFF](https://www.reddit.com/r/DynastyFF/comments/1q19tbp/should_i_leave_a_league_adding_commissioner_fees/)
- An entire recurring genre exists: *"Your Annual PSA: PAY YOUR FUCKING DUES!"* — [r/fantasyfootball](https://www.reddit.com/r/fantasyfootball/comments/3k95rr/your_annual_psa_pay_your_fucking_dues/)

**Implication:** "track who paid, lock the pot, neutral source of truth" is a killer feature. Pundit's flagship $3,900-pot use case lands squarely here.

### Theme C — Custom / house-rule scoring is wanted and not available *(C)* — Pundit's core thesis, validated
- *"Would like the ability to set up our own scoring system… I appreciate the format itself, but the overall scoring system is very basic."* — RYP App Store, 2023-10-06 (a 3-star review explicitly asking for configurable scoring)
- *"I built a free World Cup predictor app because I wanted fully custom rules for my office pool."* — [r/iosapps](https://www.reddit.com/r/iosapps/comments/1sfw0ud/i_built_a_free_world_cup_predictor_app_because_i/)
- *"I am looking for one of those office pool challenge games based on predictions of world cup results, but one that can be tweaked with quite [a few custom rules]…"* — [r/SideProject](https://www.reddit.com/r/SideProject/comments/1tp5p0x/built_a_world_cup_prediction_game_in_2_weeks_for/)
- Sleeper reviewer: *"Or a create your own. My friends and I bet on all kinds of things."* — App Store, 2026-06-01

**Implication:** people repeatedly build their own apps *purely* to get custom scoring. "Any rule set, no code" is the unmet need Pundit is purpose-built for.

### Theme D — Spreadsheets are the hated default *(C/P)*
- *"I had to keep track of scores via spreadsheet because I couldn't get the matchups to line up how I needed it to."* — [r/FFCommish](https://www.reddit.com/r/FFCommish/comments/1m0m060/commissioner_help_thread_sleeper_fantasy_app/)
- Builders literally market against this: *"World Cup 2026 office predictions without spreadsheet chaos"* / *"no spreadsheet required."* — [r/SideProject](https://www.reddit.com/r/SideProject/comments/1tjhl33/group_brackets_for_the_world_cup_free_no/)

**Implication:** "Replace your spreadsheet" is a positioning phrase the market already uses.

### Theme E — The Splash / OfficeFootballPool migration is actively hated *(C)* — a base ripe for poaching
When Splash absorbed the beloved OFP/legacy platforms, long-time commissioners revolted:
- *"My group of friends… have been users of Office Football Pool for 15+ years… I highly recommend all similar users to find a new platform… We run a 2000-person NFL pool and we will be looking for a new platform. If you are reading this and considering Splash… RUN AWAY from Splash."* — Splash App Store, 2026-04-10
- *"Can you guys just go back to the original website that Office Football Pool had? It was very user-friendly. It kept track of all my players and if they had paid or not, all of the players are complaining about the new website."* — Splash, 2026-03-23
- *"Splash sports bought the app that we used for our Golf One and Done pools. This app is trash. Unintuitive interface, slow leaderboards, no reminders."* — Splash, 2026-02-14
- *"Surprise!!! Hidden fees popped up on Day 3 of March Madness for my friend group's survivor pool."* — Splash, 2026-03-21

**Implication:** thousands of high-value, organized commissioners (incl. 2,000-person pools) are *actively shopping for an alternative right now*. This is a concrete acquisition target, not a hypothetical.

### Theme F — Real-money DFS apps are trust-poisoned *(P)* — defines the lane Pundit should NOT enter (yet)
The Sleeper/Splash/Dabble review corpora are dominated by withdrawal & "scam" complaints:
- *"I won close to $400 dollars and of course when I want to withdraw, 3 different methods don't work… If you want to actually leave with your winnings DONT PLAY WITH MONEY ON THIS APP."* — Sleeper, 2026-06-11
- *"Imagine coming in 1st and still not getting a payout… Save your money and just download underdog. They are scammers."* — Splash, 2026-05-15
- *"you can get all your picks right and still lose/not win. It's a racket."* — Splash, 2026-04-14 (the leaderboard payout-split mechanic is widely seen as predatory)

**Implication:** real-money custody is a trust minefield and a regulatory burden. Pundit's edge is being a **free, fun, configurable social layer** where the *group* owns the pot — sidestepping the gambling-trust war entirely (at least for MVP).

### Theme G — Joining must be dead simple or the pool dies *(C/P)*
- *"Office pools work best when joining is stupid simple and the trash talk is easier than the setup."* — [r/SideProject](https://www.reddit.com/r/SideProject/comments/1tpaqtd/world_cup_2026_prediction_pool_website_to_play/)

**Implication:** invite-by-code with zero-friction onboarding is an adoption-critical Must.

### Theme H — Reliability & login are table stakes that incumbents fail *(C/P)*
RYP reviews are littered with: *"36 entrants in the pool. over half cannot get in to see the standings… It keeps taking everyone back to the log in page"* (2025-04-12); *"the app won't open"* (2024-09-03); *"You shouldn't have to leave an app to log in. That's basic app design 101"* (2025-03-04). Splash: *"every time I open this app it requires a update, constantly annoying."*

**Implication:** a modern, fast, reliable app that just works under load (and during the tournament spike) is itself a differentiator. Low bar to clear.

### Theme I — Mobile UX / "frozen column" leaderboards *(P)*
- *"as I scroll left to see the games, the player name column would freeze to help keep all aligned."* — RYP App Store, 2024-09-23
- *"the most poorly designed apps I've ever used… contest tracking doesn't fit on a singular view which requires side-scrolling."* — Splash, 2026-02-27

**Implication:** Pundit's leaderboard/all-games grid must nail mobile (sticky player column, no horizontal scroll hell). This maps directly to Pundit's existing Leaderboard / All Games tabs.

### Theme J — Tie-breaks & season-long scoring gaps *(C)*
- *"YTD scoring does not include tie breakers. What's the point of that?… How hard would it be to include that in YTD?"* — RYP, 2024-09-12

**Implication:** Pundit already has a tiebreak engine (total points → exact hits → seed). Expose it visibly and configurably — it's a stated incumbent gap.

### Loved features worth keeping/copying
- **Ease of use is the bar to beat** — RYP at its best is praised relentlessly: *"High quality and easy to use! I'm a commissioner for multiple sporting events… RYP is my go-to."* (App Store, 2023-03-10); *"Usable for the non-die-hard sports fans too!"*
- **Sense of community / connecting distant friends & family** — repeatedly the emotional payoff: *"Friends and family in different countries are able to connect and share the competitive experience."* (RYP)
- **Auto collection + auto payout** is the thing people tolerate Splash's bad UX for. [u/splash_sports](https://www.reddit.com/user/splash_sports/)
- **Big-pot survivor contests are genuinely fun** when they work: *"March Madness Survivor was a lot of fun. Huge contests with $3M in the pot… App is easy to use."* (Splash, 2026-04-10)
- **Free + voluntary-pay** model is explicitly appreciated. [Office Pool Junkie](https://www.officepooljunkie.com/)
- **Copy-picks / banter** (Dabble) drive social engagement: *"The copy feature is dope."*

---

## 4. Pundit differentiation thesis

> **Every competitor hard-codes the game. Pundit makes the game data.**

The market is rigid in three ways Pundit isn't:

1. **Fixed formats vs. a config engine.** Sleeper, Splash, ESPN, Yahoo, RYP all offer a *menu* of preset game types. The moment a group wants its own scoring (e.g. "3 pts exact score, 1 pt correct result, bonus for calling an upset, Final-4 champion picks"), users hit a wall — and go build a spreadsheet or their own app (Themes C & D). Pundit's engine (`scoreOne` walking ordered tiers; per-tier custom `test()` functions; `adjustments` for off-data house rules) is *designed* to express arbitrary rules as data. **Adding a pool is adding a file, not editing the engine.**

2. **Real-money custody vs. group-owned pots.** The DFS apps monetize by holding the money — which is exactly what poisons their trust (Theme F) and chains them to state-by-state gambling regulation. Pundit can let the *group* own the pot and simply be the neutral, transparent scorekeeper and payment *tracker* — globally usable, no KYC, no "they stole my withdrawal" reviews.

3. **Surprise fees & forced migrations vs. honest, stable pricing.** RYP's bait-and-switch (Theme A) and Splash's migration backlash (Theme E) have created a pool of angry, organized commissioners actively seeking an alternative *this season*. Pundit's wedge: transparent/free social hosting + the configurability they actually wanted.

**Where Pundit wins:** the group that has *house rules* — a workplace, a friend group, a family WhatsApp, a fan community — running a recurring custom-scored competition, who want it to be fun, fair, mobile, and not a spreadsheet or a scam. That group is currently underserved by everyone.

**Honest risks to acknowledge:**
- Network effects favour incumbents; Pundit must win on configurability + UX in a beachhead niche (WC 2026 custom pools) before broadening.
- "Configurable" can become "complex." Commissioner setup must feel like a friendly form, not a config file (this is the Commissioner-mode design challenge on the roadmap).
- If Pundit ever touches real money, it inherits the regulatory + trust burden it's currently avoiding — keep that out of MVP.

---

## 5. Positioning & messaging

**One-line positioning:**
> **Pundit — run any sports pool, by your rules. The spreadsheet-killer for custom prediction pools.**

**Three value props:**
1. **Your rules, no code.** Any scoring, any bonus, any prize structure — Pundit bends to your house rules instead of forcing you into a fixed format. *(Evidence: Themes C, D, J)*
2. **You own the pot. Pundit keeps it fair.** Transparent standings, who-paid tracking, and a neutral source of truth — without holding your money or a gambling licence. *(Evidence: Themes B, F)*
3. **Dead-simple to join, beautiful on mobile.** Invite by code, pick in seconds, no surprise fees, works when the whole group piles in on game day. *(Evidence: Themes A, G, H, I)*

**Tagline candidates:**
- *"A pool is data, not code."* (founder-true, dev-flavored)
- *"Run the pool. Skip the spreadsheet."*
- *"Your league. Your rules. Your pundits."*
- *"Every group has house rules. Now they have an app."*
- *"Predict. Compete. No spreadsheet, no scam."*

**Target first-users (beachhead, in order):**
1. **The custom-rule World Cup 2026 commissioner** — riding the WC demand wave; Pundit already ships a 27-player, 72-game, custom-scored WC pool as living proof.
2. **Disaffected RYP / OfficeFootballPool / Splash commissioners** actively shopping for an alternative (Theme E) — organized, high-value, big rosters.
3. **Office / friend-group pick'em & survivor hosts** sick of spreadsheets and surprise fees.

---

## 6. Feature backlog — MoSCoW (friends-MVP)

Each item tagged with the evidence (Theme letter or §1 signal) that justifies it. Scope discipline: the MVP's job is to prove "configurable pool + frictionless join + reliable mobile standings" with a real friend group — **not** to handle money or auto-import fixtures.

### MUST have (MVP — ship to friends)
- **Auth + create/join pool by invite code** — zero-friction onboarding. *(Theme G; roadmap item 2)*
- **Persistence (Supabase): players, games, results, predictions** — survives reload; `results` is the one mutable table. *(Roadmap item 1; without this it's a demo, not a product)*
- **The config-driven scoring engine, intact** — ordered tiers, custom `test()`, `adjustments`, tiebreak (points → exact hits → seed). This IS the product. *(Theme C, J)*
- **Reliable, fast mobile leaderboard + all-games grid with sticky player column** — no horizontal-scroll hell, loads under game-day load. *(Themes H, I)*
- **Make-your-picks flow with a clear lock deadline** — pick in seconds, locked at kickoff. *(Theme G; RYP "doesn't save" complaints)*
- **Player view + human-readable Rules tab** (already driven off the config `rules` object). *(Transparency = trust, Theme F)*
- **"Who's paid" tracker (manual toggle by commissioner)** — lightweight: mark each player paid/unpaid against the pot, no money movement. *(Theme B — the #1 commissioner pain, cheaply addressed)*
- **Transparent, honest pricing/no-surprise-fee promise on the social tier** — the explicit anti-RYP. *(Theme A)*

### SHOULD have (fast-follow)
- **Commissioner result-entry UI with audit trail** — who entered/changed a result and when (neutral source of truth). *(Themes B, F)*
- **Pick reminders / deadline notifications** (push + email) — incumbents fail at this; *"no reminders"* is a named Splash complaint. *(Theme E, H)*
- **In-pool message board / trash talk** — community is the emotional payoff and a stated RYP gap (*"Please add Message board to the app"*). *(Loved-features; Theme G)*
- **Shareable standings image / link** — virality + the "smoking my buddies" loop. *(Loved-features)*
- **Commissioner setup as a guided form** (the config object becomes a UI) — make "configurable" feel friendly, not technical. *(Roadmap item 4; risk mitigation from §4)*

### COULD have (later)
- **Fixtures feed / auto result import** per sport — removes manual result entry. *(Roadmap item 3; valuable but not MVP)*
- **Copy-picks & creator/expert follows** — proven social hook from Dabble. *(Loved-features)*
- **Multiple game-format templates** (survivor, confidence, squares, bracket) expressed in the config engine — broaden TAM beyond score-prediction. *(Competitor breadth; RYP's 42 formats)*
- **Multi-tenant / multiple concurrent pools per user** with a unified "my pools" home. *(RYP "all my pools in one place" is loved)*
- **Optional escrow / pot-holding integration** (partner, don't build) — only if demand proves out; inherits trust/regulatory burden. *(Theme B/F — handle with extreme care)*

### WON'T have (explicitly out of MVP scope)
- **Real-money custody / payouts / DFS mechanics** — the trust + regulatory minefield (Theme F). Group owns the pot; Pundit tracks, doesn't hold.
- **Live odds / sportsbook lines** — different product; some users ask, but it's scope creep for a social pool.
- **Native sportsbook / betting** — not Pundit's lane.
- **AI predictions / analytics** — not what the unmet need is about.

---

## 7. Monetization options (light)

Pricing precedents to anchor against: flat host fees (RYP $15→$0.50/entry; OfficePools $25–$200), data subscriptions (Yahoo Plus ~$49–120/yr), % rake on entries (Splash/Underdog/Dabble), escrow/payout fees (LeagueSafe $3–$5). Realistic paths for Pundit, least-risky first:

1. **Free social tier, forever (acquisition wedge).** Genuinely free to host a pool — the explicit anti-RYP/anti-Splash play (Themes A, E). This is the growth engine; do not put surprise fees on it.
2. **Premium commissioner tools (subscription or per-pool).** The most natural revenue: advanced scoring builder, custom branding, larger rosters, message board, scheduled reminders, exportable history, multiple concurrent pools. Commissioners already pay $25–$200 elsewhere and are the ones who feel the pain — they'll pay to remove it. Price transparently and below incumbents.
3. **Optional flat "big pool" fee** for very large rosters (e.g. >100 players) — mirrors the only pricing model users *don't* resent (flat, disclosed up front), unlike per-entry surprises.
4. **Escrow/pot-holding as a partnered add-on (later, opt-in).** If/when demand proves out, integrate a LeagueSafe-style trusted custodian rather than building money custody in-house — capturing Theme B value without the Theme F trust war.
5. **Avoid for now:** ads on the core experience (OfficePools charges $200 to *remove* ads — users resent them), and any % rake on group pots (reads as "the house taking a cut," the exact Splash grievance).

**Recommended starting posture:** free social tier to win the WC-2026 beachhead and poach disaffected commissioners → introduce a transparent **Commissioner Pro** subscription once retention is proven → consider partnered escrow only if groups ask for it.

---

## 8. Research method — scrape-success vs. fallback log (no silent gaps)

**App Store reviews (Apify) — succeeded via `johnvc/apple-app-store-reviews-api` (5★ actor, worked reliably):**
- **Splash Sports** (id 6451190245): **100 reviews** pulled (2026-01 → 2026-06). Rich; the OFP-migration backlash + payout-split complaints are from this set.
- **RunYourPool** (id 1662531821): **84 reviews** (2023 → 2025). The hidden-fee + custom-scoring + login-reliability quotes are from this set.
- **Dabble** (id 6467868797): **120 reviews** pulled, 40 analysed — confirms DFS withdrawal/limit complaints.
- **Sleeper** (id 987367543): **120 reviews** pulled, 40 analysed — confirms DFS payout/ban "scam" pattern + the WC "create your own" request.
- **OfficePools** (id 1215759347): only **8 reviews** on this listing (low-volume listing) — limited but consistent.

**App Store reviews — FAILED actor (logged, then replaced):** `thewolves/appstore-reviews-scraper` returned only `{noResults:true}` markers for every input format (appIds and startUrls both) — an actor-side failure on the free tier. **Switched to `johnvc/...` which worked.** No data lost; just a wasted first attempt.

**Google Play reviews — FELL BACK / not obtained:** `thewolves/google-play-reviews-scraper` likewise returned only `{noResults:true}` for the Sleeper package (com.sleeperbot). Given the App Store corpus + Reddit already gave saturated, consistent signal, I did **not** burn further credits chasing a third Play-Store actor. **Gap acknowledged: no Android-review data in this doc; all quoted app reviews are iOS App Store.** Sentiment is unlikely to differ materially (same apps, same complaints), but this is an explicit limitation.

**Reddit / social sentiment — succeeded via `firecrawl_search` (snippet-level):** 12+ queries across r/fantasyfootball, r/FFCommish, r/DynastyFF, r/SideProject, r/worldcup, r/CFB, r/fantasyhockey, etc. Quotes are verbatim from result snippets with source URLs. **Limitations logged:** `firecrawl_scrape`/`WebFetch` on reddit.com were **blocked** ("we do not support this site"), and the `last30days` skill returned **0 results** (SSL cert-verify failures in-sandbox for Reddit/HN/YouTube JSON). So Reddit evidence is snippet-depth (1–2 sentences each), not full-thread with upvote weighting. No X/Twitter or Instagram comment data beyond one IG hit via firecrawl_search.

**Competitor sites & market data — succeeded via `firecrawl_scrape` + WebSearch:** splashsports.com, dabble.com, officepools.com (+ pricing page), runyourpool.com (fees page), help.leaguesafe.com (via firecrawl after a WebFetch 403), plus secondary sources (PRNewswire, AGA, Pew, WSJ, CNBC, Axios, Grand View/Mordor/Precedence) read at search-snippet depth. **Flagged unknowns:** Splash's exact % service fee is unpublished; Yahoo Fantasy Plus standard annual price is inferred from a promo; fantasy-market global size varies materially by analyst (reported as a range).

**Net confidence:** High on competitor structure, pricing models, and the qualitative pain themes (multiple independent sources corroborate each major theme). Medium on precise market-size figures (analyst-dependent ranges) and Android-specific sentiment (not scraped).
