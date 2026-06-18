import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { getCompetition } from '../data';
import { buildStandings } from '../lib/scoring';
import {
  ensureMembership,
  fetchPool,
  fetchResults,
  removeResult,
  subscribeResults,
  upsertResult,
} from '../lib/pool-data';
import type { Competition, Score, StandingRow } from '../lib/types';
import { useAuth } from './auth-context';

/**
 * Holds the active tenant pool + its mutable `results`.
 *
 * Live mode: pool config + results come from Supabase, with a realtime
 * subscription on `results` so a commissioner's score entry reorders
 * everyone's board within ~1s. Local mode: falls back to the static
 * seed config so the app still renders if the pool isn't seeded yet or
 * the network is down. The scoring engine is pure — standings just
 * recompute from whatever `results` map it's handed.
 */
type Source = 'loading' | 'live' | 'local';

interface PoolValue {
  comp: Competition;
  results: Record<number, Score>;
  setResult: (gameNo: number, score: Score | null) => Promise<void>;
  standings: StandingRow[];
  you?: StandingRow;
  youName: string;
  source: Source;
  poolId: string | null;
  isCommissioner: boolean;
  refresh: () => Promise<void>;
}

const PoolContext = createContext<PoolValue | null>(null);

const staticComp = () => getCompetition();

export function PoolProvider({ children }: { children: ReactNode }) {
  const { session, displayName } = useAuth();
  const uid = session?.user.id ?? null;

  const [comp, setComp] = useState<Competition>(staticComp);
  const [results, setResults] = useState<Record<number, Score>>(() => ({ ...staticComp().results }));
  const [source, setSource] = useState<Source>('loading');
  const [poolId, setPoolId] = useState<string | null>(null);
  const [isCommissioner, setIsCommissioner] = useState(false);
  const poolIdRef = useRef<string | null>(null);

  const loadLive = useCallback(async () => {
    if (!uid) return;
    try {
      const pool = await fetchPool(uid);
      if (!pool) {
        // No pool seeded yet — run on the static demo config.
        setComp(staticComp());
        setResults({ ...staticComp().results });
        setSource('local');
        setPoolId(null);
        setIsCommissioner(false);
        poolIdRef.current = null;
        return;
      }
      await ensureMembership(pool.poolId, uid, displayName);
      const live = await fetchResults(pool.poolId);
      setComp(pool.comp);
      setResults(live);
      setPoolId(pool.poolId);
      setIsCommissioner(pool.isCommissioner);
      setSource('live');
      poolIdRef.current = pool.poolId;
    } catch (e: any) {
      // Network / RLS / not-seeded → graceful local fallback.
      console.warn('[pool] live load failed, using local seed:', e?.message ?? e);
      setComp(staticComp());
      setResults({ ...staticComp().results });
      setSource('local');
      setPoolId(null);
      setIsCommissioner(false);
      poolIdRef.current = null;
    }
  }, [uid, displayName]);

  // Load on sign-in; subscribe to realtime result changes for the live pool.
  useEffect(() => {
    if (!uid) {
      setSource('loading');
      return;
    }
    let unsub: (() => void) | undefined;
    let cancelled = false;
    (async () => {
      await loadLive();
      const id = poolIdRef.current;
      if (!cancelled && id) {
        unsub = subscribeResults(id, () => {
          fetchResults(id).then((r) => !cancelled && setResults(r)).catch(() => {});
        });
      }
    })();
    return () => {
      cancelled = true;
      unsub?.();
    };
  }, [uid, loadLive]);

  // Commissioner result entry (live) or local edit (demo / simulator-free path).
  const setResult = useCallback(
    async (gameNo: number, score: Score | null) => {
      // Optimistic local update first.
      setResults((prev) => {
        const next = { ...prev };
        if (score) next[gameNo] = score;
        else delete next[gameNo];
        return next;
      });
      const id = poolIdRef.current;
      if (source === 'live' && id && isCommissioner && uid) {
        try {
          if (score) await upsertResult(id, gameNo, score, uid);
          else await removeResult(id, gameNo);
        } catch (e: any) {
          console.warn('[pool] result write failed, rolling back:', e?.message ?? e);
          const fresh = await fetchResults(id).catch(() => null);
          if (fresh) setResults(fresh);
          throw e;
        }
      }
    },
    [source, isCommissioner, uid]
  );

  const youName = useMemo(() => {
    const dn = displayName?.trim().toLowerCase();
    const match = dn && comp.players.find((p) => p.toLowerCase() === dn);
    return match ?? comp.meta.highlightPlayer ?? comp.players[0];
  }, [displayName, comp]);

  const standings = useMemo(() => buildStandings(comp, results), [comp, results]);
  const you = useMemo(() => standings.find((r) => r.name === youName), [standings, youName]);

  const value: PoolValue = {
    comp,
    results,
    setResult,
    standings,
    you,
    youName,
    source,
    poolId,
    isCommissioner,
    refresh: loadLive,
  };
  return <PoolContext.Provider value={value}>{children}</PoolContext.Provider>;
}

export function usePool(): PoolValue {
  const ctx = useContext(PoolContext);
  if (!ctx) throw new Error('usePool must be used within a PoolProvider');
  return ctx;
}
