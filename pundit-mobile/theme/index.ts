// ============================================================
// Pundit theme — Option A "The Call Sheet". Ink / paper / coral.
// The app is the LEDGER world (light paper background); the landing
// hero is the CHALKBOARD world (ink). Depth comes from ink/paper
// contrast + hairline rules + offset block shadows — never blur.
// Coral is the single hot accent: the act of *calling* only.
// ============================================================

// Named brand roles (from docs/design-explorations/option-a).
export const palette = {
  ink: '#16181D',
  ink2: '#2A2D35',
  paper: '#F2EDE4',
  paper2: '#E8E1D4',
  white: '#FFFFFF',
  coral: '#FF5436',
  mint: '#1FB58F',
  slate: '#5B6270',
  slateSoft: '#8A8F99',
  hairline: 'rgba(22,24,29,0.14)',
  hairlineOnInk: 'rgba(242,237,228,0.16)',
} as const;

// Back-compatible semantic keys — every screen reads from here. Mapped
// onto Call Sheet roles so the whole app re-skins from this one object.
export const colors = {
  // Core surfaces (ledger / paper world)
  bg: palette.paper,
  surface: palette.white, // cards: white on paper, with block shadow + ink border
  surface2: palette.paper2, // insets, zebra rows
  border: palette.hairline,
  borderStrong: palette.ink,
  // Text
  text: palette.ink,
  textMuted: palette.slate,
  textSubtle: palette.slateSoft,
  // Brand — coral is "the call"
  primary: palette.coral,
  primaryStrong: palette.coral,
  primarySoft: palette.coral,
  accent: palette.coral,
  accentStrong: palette.coral,
  // Ink (chalkboard) surfaces — hero cards, nav
  ink: palette.ink,
  ink2: palette.ink2,
  onInk: palette.paper,
  onInkMuted: 'rgba(242,237,228,0.62)',
  // Semantic — meaning only
  positive: palette.mint, // exact hit / gains / "the data agreed"
  negative: palette.coral, // miss / drops
  warning: '#C98A1A',
  info: palette.slate, // correct-result tier (the quiet point)
  // Podium
  gold: '#C9A227',
  silver: '#9AA0A8',
  bronze: '#A56A3A',
} as const;

// No gradients in Call Sheet — kept as flat solids so legacy imports
// (LinearGradient) still resolve without reintroducing the old look.
export const gradients = {
  brand: [palette.ink, palette.ink] as [string, string],
  iconBg: [palette.ink, palette.ink] as [string, string],
  highlight: [palette.ink, palette.ink2] as [string, string],
} as const;

// Group badge hues (A–L). Muted, ink-friendly — coral stays reserved.
export const groupColors: Record<string, string> = {
  A: '#C0563B', B: '#C98A1A', C: '#A8881E', D: '#3E8E5A',
  E: '#1FB58F', F: '#2E8C97', G: '#3B6CA8', H: '#5E5B8C',
  I: '#A8527E', J: '#B0495A', K: '#2F8A6B', L: '#6B6F8C',
};

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;

export const radii = { sm: 4, md: 6, lg: 8, pill: 999 } as const;

// Signature offset "printed card" shadow (ink, no blur) — the ledger card look.
export const blockShadow = {
  shadowColor: palette.ink,
  shadowOffset: { width: 5, height: 6 },
  shadowOpacity: 0.9,
  shadowRadius: 0,
  elevation: 6,
} as const;
