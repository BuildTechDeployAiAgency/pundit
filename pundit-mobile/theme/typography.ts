// ============================================================
// Pundit typography — Option A "The Call Sheet" three voices:
//   Display  — Bricolage Grotesque (opinionated, swaggering headlines)
//   Body     — Inter (does the explaining)
//   Data     — Geist Mono (the ledger voice: EVERY score, point total,
//              rank, player row and metadata label is monospaced —
//              data looks recorded, tabular, on-the-record).
// ============================================================

import type { TextStyle } from 'react-native';

export const fonts = {
  display: 'BricolageGrotesque_800ExtraBold',
  displayBold: 'BricolageGrotesque_700Bold',
  displaySemibold: 'BricolageGrotesque_600SemiBold',
  body: 'Inter_400Regular',
  bodyStrong: 'Inter_600SemiBold',
  bodyBold: 'Inter_700Bold',
  mono: 'GeistMono_400Regular',
  monoMedium: 'GeistMono_500Medium',
  monoStrong: 'GeistMono_600SemiBold',
} as const;

export const type = {
  // Display — Bricolage, tight, used with restraint
  display: { fontFamily: fonts.display, fontSize: 40, lineHeight: 40, letterSpacing: -1 },
  h1: { fontFamily: fonts.display, fontSize: 30, lineHeight: 32, letterSpacing: -0.6 },
  h2: { fontFamily: fonts.displayBold, fontSize: 24, lineHeight: 28, letterSpacing: -0.4 },
  h3: { fontFamily: fonts.bodyStrong, fontSize: 18, lineHeight: 24 },
  // Body — Inter
  body: { fontFamily: fonts.body, fontSize: 16, lineHeight: 24 },
  bodyStrong: { fontFamily: fonts.bodyStrong, fontSize: 16, lineHeight: 24 },
  caption: { fontFamily: fonts.body, fontSize: 13, lineHeight: 18 },
  // Data / Utility — Geist Mono. Labels uppercase + tracked, like a printed sheet.
  overline: {
    fontFamily: fonts.monoStrong,
    fontSize: 11,
    lineHeight: 16,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
  },
  mono: { fontFamily: fonts.mono, fontSize: 14, lineHeight: 20, fontVariant: ['tabular-nums'] },
  monoStrong: { fontFamily: fonts.monoStrong, fontSize: 14, lineHeight: 20, fontVariant: ['tabular-nums'] },
  // Big recorded number (point totals, the scoreline)
  stat: {
    fontFamily: fonts.monoStrong,
    fontSize: 24,
    lineHeight: 28,
    fontVariant: ['tabular-nums'],
  },
  // Hero scoreline — Bricolage, like the LOCKED slip
  scoreline: { fontFamily: fonts.display, fontSize: 44, lineHeight: 46, letterSpacing: 1 },
} satisfies Record<string, TextStyle>;
