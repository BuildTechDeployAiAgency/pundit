import { useState, useMemo } from "react";
import { getCompetition } from "./data/index.js";
import { buildStandings, scoreOne, gamesPlayed } from "./lib/scoring.js";

const GROUP_COLORS = {
  A:"#ef4444",B:"#f97316",C:"#eab308",D:"#84cc16",E:"#22c55e",F:"#14b8a6",
  G:"#06b6d4",H:"#3b82f6",I:"#6366f1",J:"#8b5cf6",K:"#d946ef",L:"#ec4899"
};

export default function App() {
  const comp = getCompetition();              // active competition config
  const YOU = comp.meta.highlightPlayer;
  const PLAYERS = comp.players;
  const GAMES = comp.games;
  const TIERS = comp.scoring.tiers;
  const RULES = comp.rules;

  const [results, setResults] = useState(() => ({ ...comp.results }));
  const [tab, setTab] = useState("leaderboard");
  const [viewer, setViewer] = useState(YOU);
  const [edit, setEdit] = useState(null);
  const [eh, setEh] = useState("");
  const [ea, setEa] = useState("");

  const board = useMemo(() => buildStandings(comp, results), [comp, results]);
  const played = gamesPlayed(results);
  const youRow = board.find((r) => r.name === YOU);

  function startEdit(g) {
    setEdit(g.n);
    const r = results[g.n];
    setEh(r ? String(r[0]) : "");
    setEa(r ? String(r[1]) : "");
  }
  function saveEdit(n) {
    if (eh === "" || ea === "") return;
    setResults((p) => ({ ...p, [n]: [parseInt(eh), parseInt(ea)] }));
    setEdit(null);
  }
  function clearEdit(n) {
    setResults((p) => { const c = { ...p }; delete c[n]; return c; });
    setEdit(null);
  }

  const wrap = { minHeight:"100vh", background:"#0a0e1a", color:"#e2e8f0",
    fontFamily:"system-ui,-apple-system,sans-serif", padding:"16px" };

  return (
    <div style={wrap}>
      <div style={{ maxWidth:980, margin:"0 auto" }}>
        {/* Header */}
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:12, marginBottom:18 }}>
          <div>
            <div style={{ fontSize:22, fontWeight:800, letterSpacing:-0.5 }}>
              Pundit <span style={{ color:"#64748b", fontWeight:600 }}>· {comp.meta.name}</span>
            </div>
            <div style={{ fontSize:13, color:"#64748b" }}>
              {played} of {comp.meta.totalGames} games scored · {PLAYERS.length} players
            </div>
          </div>
          {youRow && (
            <div style={{ background:"linear-gradient(135deg,#d946ef22,#8b5cf622)", border:"1px solid #8b5cf655", borderRadius:14, padding:"10px 16px", textAlign:"right" }}>
              <div style={{ fontSize:11, color:"#c4b5fd", textTransform:"uppercase", letterSpacing:1 }}>{YOU}</div>
              <div style={{ fontSize:20, fontWeight:800 }}>{youRow.pts} pts · #{youRow.rank}</div>
              <div style={{ fontSize:11, color:"#94a3b8" }}>
                {youRow.byTier.exact || 0} exact · {youRow.byTier.result || 0} results
              </div>
            </div>
          )}
        </div>

        {/* Tabs */}
        <div style={{ display:"flex", gap:8, marginBottom:16 }}>
          {[["leaderboard","Leaderboard"],["games","All Games"],["player","Player View"],["rules","Rules"]].map(([k,label]) => (
            <button key={k} onClick={() => setTab(k)}
              style={{ flex:1, padding:"10px", borderRadius:10, border:"none", cursor:"pointer", fontWeight:700, fontSize:14,
                background: tab===k?"#8b5cf6":"#1e293b", color: tab===k?"#fff":"#94a3b8" }}>
              {label}
            </button>
          ))}
        </div>

        {/* Leaderboard */}
        {tab==="leaderboard" && (
          <div>
            <div style={{ display:"flex", gap:10, marginBottom:14 }}>
              {board.slice(0,3).map((r,idx) => (
                <div key={r.name} style={{ flex:1, background:"#111827", border:`1px solid ${["#fbbf24","#94a3b8","#b45309"][idx]}55`, borderRadius:14, padding:"14px", textAlign:"center" }}>
                  <div style={{ fontSize:22 }}>{["🥇","🥈","🥉"][idx]}</div>
                  <div style={{ fontWeight:800, fontSize:16, marginTop:4 }}>{r.name}</div>
                  <div style={{ fontSize:22, fontWeight:800, color:"#a78bfa" }}>{r.pts}</div>
                  <div style={{ fontSize:11, color:"#64748b" }}>{r.byTier.exact || 0} exact · {r.byTier.result || 0} res</div>
                </div>
              ))}
            </div>
            <div style={{ background:"#111827", borderRadius:14, overflow:"hidden", border:"1px solid #1e293b" }}>
              <table style={{ width:"100%", borderCollapse:"collapse", fontSize:14 }}>
                <thead>
                  <tr style={{ background:"#1e293b", color:"#94a3b8", fontSize:12, textTransform:"uppercase", letterSpacing:0.5 }}>
                    <th style={{ padding:"10px 12px", textAlign:"left" }}>#</th>
                    <th style={{ padding:"10px 12px", textAlign:"left" }}>Player</th>
                    <th style={{ padding:"10px 8px", textAlign:"center" }}>Pts</th>
                    <th style={{ padding:"10px 8px", textAlign:"center" }}>Exact</th>
                    <th style={{ padding:"10px 8px", textAlign:"center" }}>Result</th>
                    <th style={{ padding:"10px 8px", textAlign:"center" }}>GP</th>
                  </tr>
                </thead>
                <tbody>
                  {board.map((r) => {
                    const you = r.name===YOU;
                    return (
                      <tr key={r.name} style={{ borderTop:"1px solid #1e293b", background: you?"#8b5cf618":"transparent" }}>
                        <td style={{ padding:"9px 12px", fontWeight:700, color: r.rank<=3?"#fbbf24":"#64748b" }}>{r.rank}</td>
                        <td style={{ padding:"9px 12px", fontWeight: you?800:600, color: you?"#d8b4fe":"#e2e8f0" }}>{r.name}{you?"  ◄":""}</td>
                        <td style={{ padding:"9px 8px", textAlign:"center", fontWeight:800, color:"#a78bfa" }}>{r.pts}</td>
                        <td style={{ padding:"9px 8px", textAlign:"center", color:"#22c55e" }}>{r.byTier.exact || 0}</td>
                        <td style={{ padding:"9px 8px", textAlign:"center", color:"#94a3b8" }}>{r.byTier.result || 0}</td>
                        <td style={{ padding:"9px 8px", textAlign:"center", color:"#475569" }}>{r.played}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div style={{ fontSize:11, color:"#475569", marginTop:10, textAlign:"center" }}>
              Scoring: {TIERS.map((t) => `${t.pts} ${t.id}`).join(" · ")} · see Rules tab for the full rule book
            </div>
          </div>
        )}

        {/* All Games */}
        {tab==="games" && (
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {GAMES.map((g) => {
              const res = results[g.n];
              const yi = PLAYERS.indexOf(YOU);
              const [yh,ya] = g.p[yi];
              const ys = res ? scoreOne(g.p[yi], res, TIERS) : null;
              const editing = edit===g.n;
              return (
                <div key={g.n} style={{ background:"#111827", border:"1px solid #1e293b", borderRadius:12, padding:"10px 14px", display:"flex", alignItems:"center", gap:12, flexWrap:"wrap" }}>
                  <div style={{ width:26, height:26, borderRadius:7, background:GROUP_COLORS[g.grp]||"#475569", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, fontSize:12, color:"#0a0e1a" }}>{g.grp}</div>
                  <div style={{ flex:1, minWidth:200 }}>
                    <div style={{ fontSize:11, color:"#475569" }}>Game {g.n} · {g.d}</div>
                    <div style={{ fontWeight:700, fontSize:15 }}>{g.h} <span style={{ color:"#475569" }}>vs</span> {g.a}</div>
                  </div>
                  <div style={{ textAlign:"center" }}>
                    <div style={{ fontSize:10, color:"#475569", textTransform:"uppercase" }}>{YOU}</div>
                    <div style={{ fontWeight:700, color:"#a78bfa" }}>{yh}–{ya}</div>
                  </div>
                  {!editing ? (
                    <div onClick={() => startEdit(g)} style={{ cursor:"pointer", textAlign:"center", minWidth:80, background: res?"#1e293b":"#0f172a", border:"1px dashed #334155", borderRadius:8, padding:"6px 10px" }}>
                      <div style={{ fontSize:10, color:"#475569", textTransform:"uppercase" }}>Result</div>
                      <div style={{ fontWeight:800, color: res?"#e2e8f0":"#475569" }}>{res ? `${res[0]}–${res[1]}` : "tap to add"}</div>
                    </div>
                  ) : (
                    <div style={{ display:"flex", alignItems:"center", gap:4 }}>
                      <input value={eh} onChange={(e) => setEh(e.target.value.replace(/[^0-9]/g,""))} style={{ width:34, padding:"6px", textAlign:"center", borderRadius:6, border:"1px solid #334155", background:"#0a0e1a", color:"#fff" }} />
                      <span style={{ color:"#475569" }}>–</span>
                      <input value={ea} onChange={(e) => setEa(e.target.value.replace(/[^0-9]/g,""))} style={{ width:34, padding:"6px", textAlign:"center", borderRadius:6, border:"1px solid #334155", background:"#0a0e1a", color:"#fff" }} />
                      <button onClick={() => saveEdit(g.n)} style={{ padding:"6px 8px", borderRadius:6, border:"none", background:"#22c55e", color:"#fff", cursor:"pointer", fontWeight:700 }}>✓</button>
                      <button onClick={() => clearEdit(g.n)} style={{ padding:"6px 8px", borderRadius:6, border:"none", background:"#334155", color:"#fff", cursor:"pointer" }}>✕</button>
                    </div>
                  )}
                  <div style={{ width:42, textAlign:"center" }}>
                    {ys && (
                      <span style={{ fontWeight:800, padding:"3px 8px", borderRadius:20, fontSize:12,
                        background: ys.tier==="exact"?"#22c55e33":ys.tier==="result"?"#8b5cf633":"#ef444433",
                        color: ys.tier==="exact"?"#4ade80":ys.tier==="result"?"#a78bfa":"#f87171" }}>+{ys.pts}</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Player View */}
        {tab==="player" && (
          <div>
            <select value={viewer} onChange={(e) => setViewer(e.target.value)}
              style={{ width:"100%", padding:"10px", borderRadius:10, border:"1px solid #334155", background:"#111827", color:"#e2e8f0", fontSize:15, fontWeight:700, marginBottom:14 }}>
              {PLAYERS.map((p) => <option key={p} value={p}>{p}{p===YOU?"  (you)":""}</option>)}
            </select>
            {(() => {
              const pi = PLAYERS.indexOf(viewer);
              const row = board.find((r) => r.name === viewer);
              const scored = GAMES.filter((g) => results[g.n]);
              return (
                <div>
                  <div style={{ display:"flex", gap:10, marginBottom:14 }}>
                    {[["Points",row.pts,"#a78bfa"],["Rank","#"+row.rank,"#fbbf24"],["Exact",row.byTier.exact||0,"#4ade80"],["Results",row.byTier.result||0,"#60a5fa"]].map(([l,v,c]) => (
                      <div key={l} style={{ flex:1, background:"#111827", border:"1px solid #1e293b", borderRadius:12, padding:"12px", textAlign:"center" }}>
                        <div style={{ fontSize:11, color:"#64748b", textTransform:"uppercase" }}>{l}</div>
                        <div style={{ fontSize:22, fontWeight:800, color:c }}>{v}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
                    {scored.map((g) => {
                      const [ph,pa] = g.p[pi];
                      const [ah,aa] = results[g.n];
                      const s = scoreOne(g.p[pi], results[g.n], TIERS);
                      return (
                        <div key={g.n} style={{ background:"#111827", border:"1px solid #1e293b", borderRadius:10, padding:"8px 12px", display:"flex", alignItems:"center", gap:10 }}>
                          <div style={{ width:22, height:22, borderRadius:6, background:GROUP_COLORS[g.grp]||"#475569", fontSize:11, fontWeight:800, color:"#0a0e1a", display:"flex", alignItems:"center", justifyContent:"center" }}>{g.grp}</div>
                          <div style={{ flex:1, fontSize:13, fontWeight:600 }}>{g.h} vs {g.a}</div>
                          <div style={{ fontSize:12, color:"#64748b" }}>pick <b style={{ color:"#cbd5e1" }}>{ph}–{pa}</b></div>
                          <div style={{ fontSize:12, color:"#64748b" }}>actual <b style={{ color:"#e2e8f0" }}>{ah}–{aa}</b></div>
                          <span style={{ fontWeight:800, padding:"2px 8px", borderRadius:20, fontSize:12, minWidth:30, textAlign:"center",
                            background: s.tier==="exact"?"#22c55e33":s.tier==="result"?"#8b5cf633":"#ef444433",
                            color: s.tier==="exact"?"#4ade80":s.tier==="result"?"#a78bfa":"#f87171" }}>+{s.pts}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* Rules */}
        {tab==="rules" && (
          <div>
            <div style={{ background:"linear-gradient(135deg,#8b5cf622,#d946ef18)", border:"1px solid #8b5cf640", borderRadius:14, padding:"16px 18px", marginBottom:16 }}>
              <div style={{ fontSize:18, fontWeight:800 }}>{RULES.competition}</div>
              <div style={{ fontSize:13, color:"#a5b4fc", marginTop:2 }}>{RULES.tagline}</div>
            </div>
            {RULES.sections.map((sec) => (
              <div key={sec.id} style={{ marginBottom:16 }}>
                <div style={{ display:"flex", alignItems:"center", gap:9, marginBottom:8 }}>
                  <span style={{ fontSize:18 }}>{sec.icon}</span>
                  <span style={{ fontSize:16, fontWeight:800, letterSpacing:-0.3 }}>{sec.title}</span>
                </div>
                {sec.blurb && <div style={{ fontSize:13, color:"#94a3b8", marginBottom:10, lineHeight:1.5 }}>{sec.blurb}</div>}
                <div style={{ display:"flex", flexDirection:"column", gap:7 }}>
                  {sec.rows.map((r,idx) => {
                    const money = String(r.pts).startsWith("$");
                    return (
                      <div key={idx} style={{ display:"flex", gap:12, background:"#111827", border:"1px solid #1e293b", borderRadius:11, padding:"11px 13px", alignItems:"flex-start" }}>
                        <div style={{ minWidth:54, textAlign:"center", flexShrink:0 }}>
                          <span style={{ display:"inline-block", minWidth:42, padding:"5px 8px", borderRadius:9, fontWeight:800, fontSize: money?13:15,
                            background: money?"#22c55e22":"#8b5cf622", color: money?"#4ade80":"#a78bfa" }}>{r.pts}</span>
                        </div>
                        <div style={{ flex:1 }}>
                          <div style={{ fontWeight:700, fontSize:14, marginBottom: r.desc?2:0 }}>{r.label}</div>
                          {r.desc && <div style={{ fontSize:12.5, color:"#94a3b8", lineHeight:1.5 }}>{r.desc}</div>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
            <div style={{ fontSize:11, color:"#475569", textAlign:"center", marginTop:18, paddingTop:14, borderTop:"1px solid #1e293b" }}>{RULES.credit}</div>
          </div>
        )}
      </div>
    </div>
  );
}
