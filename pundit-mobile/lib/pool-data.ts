// ============================================================
// Supabase data-access for a tenant pool. "A pool is data, not code":
// the full Competition (meta/players/games/scoring/rules) lives in
// `pools.config` (jsonb); `results` is the single mutable, realtime
// table. Everything is pool_id-scoped; RLS enforces tenant isolation.
//
// MVP read model: land on THE shared pool (earliest one = the demo).
// Membership is auto-ensured on entry so results RLS (is_pool_member)
// lets the user read the live board.
// ============================================================

import { supabase } from './supabase';
import type { Competition, Score } from './types';

export interface LivePool {
  poolId: string;
  name: string;
  comp: Competition;
  isCommissioner: boolean;
}

/** Resolve the pool this user should see. Prefers a pool they're a member
 *  of / commissioner of; else the earliest pool (the seeded demo). */
export async function fetchPool(userId: string): Promise<LivePool | null> {
  // Pools are readable by any authenticated user (needed to preview/join).
  // Order so the demo (first created) is the stable default.
  const { data, error } = await supabase
    .from('pools')
    .select('id, name, config, commissioner_id, created_at')
    .order('created_at', { ascending: true })
    .limit(1)
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;

  return {
    poolId: data.id,
    name: data.name,
    comp: data.config as unknown as Competition,
    isCommissioner: data.commissioner_id === userId,
  };
}

/** Ensure the user has a membership row so they can read pool-scoped data. */
export async function ensureMembership(
  poolId: string,
  userId: string,
  displayName: string | null
): Promise<void> {
  const { error } = await supabase
    .from('pool_members')
    .upsert(
      { pool_id: poolId, user_id: userId, display_name: displayName },
      { onConflict: 'pool_id,user_id', ignoreDuplicates: true }
    );
  // A duplicate / benign RLS race shouldn't break entry — surface only real errors.
  if (error && error.code !== '23505') {
    console.warn('[pool] ensureMembership:', error.message);
  }
}

/** Current results for a pool → { [gameNo]: [home, away] }. */
export async function fetchResults(poolId: string): Promise<Record<number, Score>> {
  const { data, error } = await supabase
    .from('results')
    .select('game_no, home, away')
    .eq('pool_id', poolId);
  if (error) throw error;
  const out: Record<number, Score> = {};
  for (const r of data ?? []) out[r.game_no] = [r.home, r.away];
  return out;
}

/** Subscribe to live result changes for a pool. Returns an unsubscribe fn. */
export function subscribeResults(poolId: string, onChange: () => void): () => void {
  const channel = supabase
    .channel(`results:${poolId}`)
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'results', filter: `pool_id=eq.${poolId}` },
      () => onChange()
    )
    .subscribe();
  return () => {
    supabase.removeChannel(channel);
  };
}

/** Commissioner writes a result (upsert). RLS rejects non-commissioners. */
export async function upsertResult(
  poolId: string,
  gameNo: number,
  score: Score,
  userId: string
): Promise<void> {
  const { error } = await supabase
    .from('results')
    .upsert(
      { pool_id: poolId, game_no: gameNo, home: score[0], away: score[1], entered_by: userId },
      { onConflict: 'pool_id,game_no' }
    );
  if (error) throw error;
}

/** Commissioner clears a result. */
export async function removeResult(poolId: string, gameNo: number): Promise<void> {
  const { error } = await supabase
    .from('results')
    .delete()
    .eq('pool_id', poolId)
    .eq('game_no', gameNo);
  if (error) throw error;
}
