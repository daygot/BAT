/* War of Ages — DESKTOP / browser command-center rendering */
const D = window.WOA;
const { useState: dS, useEffect: dE, useRef: dR, useMemo: dM } = React;

function dSeed() { const dt = new Date(); return dt.getFullYear() * 1000 + Math.floor((dt - new Date(dt.getFullYear(), 0, 0)) / 86400000); }
function dBuild(squad, bg, seed) { const r = D.scoreSquad(squad, bg, seed); return { squad, base: Math.round(r.base), syn: r.syn, synTotal: r.synTotal, bg: r.bg, final: Math.round(r.final) }; }

const PHASES = ['Intro', 'Muster', 'Council', 'Battle', 'Verdict'];

// ── persistent top bar ────────────────────────────────────────
function DBar({ phaseIdx, battleground, right }) {
  return (
    <div className="desk-bar">
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <Sigil size={40} />
        <div>
          <div className="deco" style={{ fontSize: 24, fontWeight: 900, lineHeight: 1 }}>War of Ages</div>
          <div className="label" style={{ fontSize: 9, marginTop: 2 }}>{battleground.name} · Daily Battlefield</div>
        </div>
      </div>
      <div className="desk-steps">
        {PHASES.map((p, i) => (
          <span key={p} className={'desk-step' + (i === phaseIdx ? ' on' : i < phaseIdx ? ' done' : '')}>{p}</span>
        ))}
      </div>
      <div className="label" style={{ fontSize: 11, minWidth: 120, textAlign: 'right' }}>{right}</div>
    </div>
  );
}

function RailTitle({ children, color }) {
  return (
    <div className="rail-title">
      <span className="caps" style={{ fontSize: 12, color: color || 'var(--ink)' }}>{children}</span>
      <span className="ln" />
    </div>
  );
}

// ── legion ledger row (own squad) ─────────────────────────────
function LedgerRow({ pos, fig, active }) {
  if (!fig) {
    return (
      <div className="panel" style={{ padding: '10px 13px', display: 'flex', alignItems: 'center', gap: 12,
        opacity: active ? 1 : 0.7, boxShadow: active ? '0 0 0 2px var(--gold-bright)' : undefined,
        animation: active ? 'woaPulseGold 1.5s ease-in-out infinite' : 'none' }}>
        <Crest dashed placeholderAbbr={pos.abbr} size={40} />
        <div style={{ flex: 1 }}>
          <div className="disp" style={{ fontSize: 16, color: active ? 'var(--seal)' : 'var(--ink-faint)' }}>The {pos.name}</div>
          <div style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 12, color: 'var(--ink-faint)' }}>
            {active ? 'Now drawing…' : 'Awaiting summons'}
          </div>
        </div>
        <div className="label" style={{ fontSize: 10 }}>{pos.abbr}</div>
      </div>
    );
  }
  return (
    <div className="panel" style={{ padding: '9px 13px', display: 'flex', alignItems: 'center', gap: 12,
      borderLeft: `4px solid ${fig.regionInk}`, animation: 'woaFadeUp 0.4s ease both' }}>
      <Crest fig={fig} size={40} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="disp" style={{ fontSize: 16, lineHeight: 1.05 }}>{fig.name}</div>
        <div style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 12, color: 'var(--ink-soft)' }}>{pos.name} · {fig.eraName}</div>
      </div>
      <div style={{ width: 118 }}><StatRow fig={fig} compact /></div>
    </div>
  );
}

function LegionLedger({ squad, activeKey }) {
  return (
    <div>
      <RailTitle color="var(--c-EASIA)">Your Legion</RailTitle>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
        {D.POSITIONS.map(p => <LedgerRow key={p.key} pos={p} fig={squad[p.key]} active={activeKey === p.key} />)}
      </div>
    </div>
  );
}

// ── INTRO ─────────────────────────────────────────────────────
function DIntro({ battleground, enemy, onBegin }) {
  const reveal = ['commander', 'strategist', 'ideology'];
  return (
    <div style={{ paddingTop: 26 }}>
      <div style={{ textAlign: 'center' }}>
        <Sigil size={84} />
        <div className="deco" style={{ fontSize: 92, fontWeight: 900, letterSpacing: '0.03em', margin: '14px 0 8px', lineHeight: 0.95 }}>War of Ages</div>
        <Banner sub="">{''}</Banner>
        <div style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 26, color: 'var(--ink-soft)', marginTop: -6 }}>
          Assemble a legion across history. Spin the wheel. Conquer the ages.
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 34, marginTop: 44, alignItems: 'start' }}>
        <div className="panel" style={{ padding: 34 }}>
          <div className="frame-rule" />
          <div className="label" style={{ marginBottom: 8 }}>Today's Battleground</div>
          <div className="disp" style={{ fontSize: 46, color: 'var(--seal)', lineHeight: 1 }}>{battleground.name}</div>
          <div style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 20, color: 'var(--ink-soft)', margin: '12px 0 22px', maxWidth: 460 }}>{battleground.terrain}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span style={dPill('var(--c-EASIA)')}>▲ {battleground.buff}</span>
            <span style={dPill('var(--seal)')}>▼ {battleground.debuff}</span>
          </div>
          <button className="btn btn-primary" style={{ width: '100%', marginTop: 30, fontSize: 17, padding: '17px' }} onClick={onBegin}>Begin Campaign ✦</button>
          <div style={{ textAlign: 'center', fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 14, color: 'var(--ink-faint)', marginTop: 12 }}>
            Spin the wheel of history. Fill all six ranks, then march.
          </div>
        </div>

        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <span className="caps" style={{ fontSize: 13 }}>The Enemy Musters</span>
            <span style={{ flex: 1, height: 1, background: 'var(--line)' }} />
            <span style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 13, color: 'var(--ink-faint)' }}>3 of 6 sighted</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {D.POSITIONS.map(p => <FigureRow key={p.key} fig={enemy[p.key]} positionAbbr={p.abbr} hidden={!reveal.includes(p.key)} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
const dPill = (c) => ({ fontFamily: 'var(--display)', fontSize: 13, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', padding: '9px 14px', borderRadius: 3, border: `1px solid ${c}`, color: c, background: 'rgba(255,250,235,0.5)' });

// ── SPIN / MUSTER ─────────────────────────────────────────────
function DSpin({ squad, setSquad, battleground, exclude, onComplete }) {
  const placed = D.POSITIONS.filter(p => squad[p.key]);
  const stepIndex = placed.length;
  const pos = D.POSITIONS[Math.min(stepIndex, 5)];
  const done = stepIndex >= 6;

  const [phase, setPhase] = dS('idle');
  const [regionRot, setRegionRot] = dS(0);
  const [eraRot, setEraRot] = dS(0);
  const [landed, setLanded] = dS({ region: null, era: null });
  const [drawn, setDrawn] = dS(null);
  const [justPlaced, setJustPlaced] = dS(null);
  const [hint, setHint] = dS(null);
  const timers = dR([]);
  dE(() => () => timers.current.forEach(clearTimeout), []);

  const regions = Object.values(D.REGIONS), eras = Object.values(D.ERAS);

  function spin() {
    if (phase !== 'idle' || done) return;
    const used = D.squadList(squad).map(f => f.name);
    let pool = D.poolFor(pos.key).filter(f => !used.includes(f.name) && !(exclude || []).includes(f.name));
    if (!pool.length) pool = D.poolFor(pos.key);
    const fig = pool[Math.floor(Math.random() * pool.length)];
    const ri = regions.findIndex(r => r.key === fig.region), ei = eras.findIndex(e => e.key === fig.era);
    const segR = 360 / regions.length, segE = 360 / eras.length;
    const targR = ((-ri * segR) % 360 + 360) % 360, targE = ((-ei * segE) % 360 + 360) % 360;
    setRegionRot(r => r + 360 * 4 + (((targR - (r % 360)) % 360 + 360) % 360));
    setEraRot(r => r + 360 * 5 + (((targE - (r % 360)) % 360 + 360) % 360));
    setLanded({ region: null, era: null }); setDrawn(null); setHint(null); setPhase('spinning');
    timers.current.push(setTimeout(() => setLanded({ region: fig.region, era: null }), 3200));
    timers.current.push(setTimeout(() => setLanded({ region: fig.region, era: fig.era }), 3550));
    timers.current.push(setTimeout(() => { setDrawn(fig); setPhase('resolved'); }, 3900));
  }
  function place() {
    if (!drawn) return;
    const next = { ...squad, [pos.key]: drawn };
    const before = D.detectSynergies(squad).length, after = D.detectSynergies(next);
    setSquad(next); setJustPlaced(pos.key); setDrawn(null); setPhase('idle'); setLanded({ region: null, era: null });
    if (after.length > before) { const fresh = after[after.length - 1]; setHint(fresh); timers.current.push(setTimeout(() => setHint(null), 2800)); }
    timers.current.push(setTimeout(() => setJustPlaced(null), 800));
    if (D.POSITIONS.filter(p => next[p.key]).length >= 6) timers.current.push(setTimeout(onComplete, 700));
  }

  return (
    <div className="desk-grid">
      <div className="rail-left"><LegionLedger squad={squad} activeKey={done ? null : pos.key} /></div>

      <div className="rail-center desk-mapwrap">
        <RailTitle>The War Map</RailTitle>
        <FormationBoard squad={squad} activePos={done ? null : pos.key} justPlaced={justPlaced} battleground={battleground} height={520} />
      </div>

      <div className="rail-right">
        <RailTitle color="var(--gold)">The Wheel of Ages</RailTitle>
        <div className="panel" style={{ padding: '22px 20px 24px', textAlign: 'center', position: 'relative' }}>
          <div className="frame-rule" />
          {!drawn ? (
            <>
              <CompassDial size={300} regionRot={regionRot} eraRot={eraRot} spinning={phase === 'spinning'} landedRegion={landed.region} landedEra={landed.era} />
              <div style={{ marginTop: 16 }}>
                <div className="label">Now drawing</div>
                <div className="disp" style={{ fontSize: 26, color: 'var(--ink)' }}>The {pos.name}</div>
                <div style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 14, color: 'var(--ink-soft)', margin: '2px 8px 0' }}>{pos.blurb}</div>
              </div>
              {phase === 'spinning' && <div className="caps" style={{ marginTop: 12, fontSize: 12, color: 'var(--seal)', animation: 'woaFloat 1s ease-in-out infinite' }}>{landed.region ? (landed.era ? 'Summoning…' : 'Era settling…') : 'The wheel turns…'}</div>}
            </>
          ) : (
            <div style={{ animation: 'woaPop 0.45s ease both' }}>
              <div className="caps" style={{ fontSize: 11, color: 'var(--gold)', marginBottom: 10 }}>✦ Drawn from the {D.REGIONS[drawn.region].name} ✦</div>
              <FigureCard fig={drawn} positionName={`${pos.name} · ${drawn.eraName}`} />
            </div>
          )}
        </div>

        <div style={{ marginTop: 16 }}>
          {phase === 'idle' && !done && <button className="btn btn-gold" style={{ width: '100%', fontSize: 16 }} onClick={spin}>Spin the Wheel — {pos.name}</button>}
          {phase === 'spinning' && <button className="btn btn-ghost" style={{ width: '100%', opacity: 0.6 }} disabled>Spinning…</button>}
          {phase === 'resolved' && drawn && <button className="btn btn-primary" style={{ width: '100%', fontSize: 16 }} onClick={place}>Take Position ✦</button>}
        </div>

        {hint && (
          <div className="panel" style={{ marginTop: 14, padding: '12px 16px', textAlign: 'center', background: 'linear-gradient(180deg,#2a2017,#3a2c1c)', border: '1px solid var(--gold)', animation: 'woaPop 0.4s ease both' }}>
            <div className="caps" style={{ fontSize: 10, color: 'var(--gold-bright)' }}>Synergy Stirring</div>
            <div className="disp" style={{ fontSize: 18, color: '#e7d3a8' }}>{hint.name} <span style={{ color: '#9fd1a8' }}>{hint.pct > 0 ? '+' : ''}{hint.pct}%</span></div>
          </div>
        )}
      </div>
    </div>
  );
}

// ── COUNCIL ───────────────────────────────────────────────────
function DCouncil({ squad, battleground, onMarch }) {
  const syn = D.detectSynergies(squad);
  return (
    <div className="desk-grid">
      <div className="rail-left"><LegionLedger squad={squad} /></div>
      <div className="rail-center desk-mapwrap">
        <RailTitle>The War Council</RailTitle>
        <FormationBoard squad={squad} battleground={battleground} height={520} />
        <div style={{ textAlign: 'center', marginTop: 14, fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 16, color: 'var(--ink-soft)' }}>
          Your legion stands assembled. The ranks await your word.
        </div>
      </div>
      <div className="rail-right">
        <RailTitle color="var(--seal)">Confirmed Synergies · {syn.length}</RailTitle>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {syn.length === 0 && <div className="panel" style={{ padding: 16, fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 14, color: 'var(--ink-faint)', textAlign: 'center' }}>No synergies stirred — your legion fights on raw merit.</div>}
          {syn.map((s, i) => <SynergyRow key={s.name} s={s} delay={i * 70} />)}
        </div>
        <button className="btn btn-primary" style={{ width: '100%', marginTop: 20, fontSize: 18, padding: '18px' }} onClick={onMarch}>⚔ March to War</button>
      </div>
    </div>
  );
}

// ── BATTLE ────────────────────────────────────────────────────
function DBattle({ player, enemy, battleground, onResolve }) {
  const [p, setP] = dS(0), [e, setE] = dS(0), [log, setLog] = dS([]), [done, setDone] = dS(false), [shake, setShake] = dS(false);
  const timers = dR([]);
  dE(() => () => timers.current.forEach(clearTimeout), []);
  function anim(setter, from, to, dur, delay) {
    timers.current.push(setTimeout(() => { const s = performance.now(); const step = (n) => { const k = Math.min(1, (n - s) / dur); setter(Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }, delay));
  }
  dE(() => {
    const T = (fn, t) => timers.current.push(setTimeout(fn, t));
    anim(setP, 0, player.base, 1100, 200); anim(setE, 0, enemy.base, 1100, 400);
    let t = 1500;
    player.syn.forEach(s => { T(() => { setLog(l => [...l, { side: 'you', ...s }]); setShake(true); T(() => setShake(false), 240); }, t); t += 720; });
    const bgPct = Math.round((player.bg - 1) * 100);
    if (bgPct !== 0) { T(() => setLog(l => [...l, { side: 'field', name: battleground.name, pct: bgPct }]), t); t += 680; }
    T(() => { anim(setP, player.base, player.final, 900, 0); anim(setE, enemy.base, enemy.final, 900, 0); }, t); t += 1100;
    T(() => setDone(true), t);
  }, []);
  return (
    <div style={{ maxWidth: 1120, margin: '0 auto', paddingTop: 8 }}>
      <div style={{ textAlign: 'center', marginBottom: 18 }}>
        <div className="deco" style={{ fontSize: 40, fontWeight: 900, color: 'var(--seal)', animation: 'woaPop 0.5s ease both' }}>⚔ The Battle is Joined ⚔</div>
        <div style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 18, color: 'var(--ink-soft)' }}>{battleground.name} · {battleground.terrain}</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: 20, marginBottom: 24 }}>
        <BattleSide label="Your Legion" squad={player.squad} score={p} ink="var(--c-EASIA)" shake={shake} lead={p >= e} />
        <div className="deco" style={{ fontSize: 36, color: 'var(--ink-faint)' }}>vs</div>
        <BattleSide label="The Enemy" squad={enemy.squad} score={e} ink="var(--seal)" align="right" lead={e > p} />
      </div>
      <div className="panel" style={{ padding: 20, minHeight: 200 }}>
        <div className="frame-rule" />
        <div className="label" style={{ textAlign: 'center', marginBottom: 12 }}>Dispatches from the Field</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {log.length === 0 && <div style={{ gridColumn: '1 / -1', textAlign: 'center', fontFamily: 'var(--serif)', fontStyle: 'italic', color: 'var(--ink-faint)', fontSize: 16, padding: '24px 0' }}>The armies take the field…</div>}
          {log.map((ev, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px', borderRadius: 3, background: 'rgba(255,250,235,0.5)', border: '1px solid var(--line)', animation: 'woaTick 0.4s ease both' }}>
              <span style={{ fontFamily: 'var(--display)', fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: ev.side === 'field' ? 'var(--gold)' : 'var(--c-EASIA)' }}>{ev.side === 'field' ? '⬡ Field' : '✦ You'}</span>
              <span className="disp" style={{ flex: 1, fontSize: 18 }}>{ev.name}</span>
              <span className="disp" style={{ fontSize: 20, color: ev.pct >= 0 ? 'var(--c-EASIA)' : 'var(--seal)' }}>{ev.pct > 0 ? '+' : ''}{ev.pct}%</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ textAlign: 'center', marginTop: 22 }}>
        {done ? <button className="btn btn-primary" style={{ minWidth: 320, fontSize: 18, padding: '17px 40px', animation: 'woaPop 0.4s ease both' }} onClick={onResolve}>Reveal the Verdict ✦</button>
          : <button className="btn btn-ghost" style={{ minWidth: 320, opacity: 0.7 }} disabled>The dust has not yet settled…</button>}
      </div>
    </div>
  );
}
function BattleSide({ label, squad, score, ink, align, shake, lead }) {
  return (
    <div className="panel" style={{ padding: '18px 20px', textAlign: align === 'right' ? 'right' : 'left' }}>
      <div className="label" style={{ fontSize: 11 }}>{label}</div>
      <div className="disp" style={{ fontSize: 88, color: ink, lineHeight: 1, animation: shake ? 'woaPop 0.24s ease' : 'none', textShadow: lead ? '0 3px 14px rgba(176,138,46,0.3)' : 'none' }}>{score}</div>
      <div style={{ display: 'flex', gap: 6, marginTop: 10, justifyContent: align === 'right' ? 'flex-end' : 'flex-start', flexWrap: 'wrap' }}>
        {D.POSITIONS.map(pp => squad[pp.key] && <Crest key={pp.key} fig={squad[pp.key]} size={34} />)}
      </div>
    </div>
  );
}

// ── VERDICT / RESULT ──────────────────────────────────────────
function DResult({ player, enemy, battleground, onReplay }) {
  const win = player.final >= enemy.final;
  const grade = D.gradeFor(player.final);
  return (
    <div style={{ maxWidth: 1320, margin: '0 auto', paddingTop: 6 }}>
      <div style={{ textAlign: 'center' }}>
        <WaxSeal grade={win ? grade : { ...grade, color: '#6b5d48' }} size={92} animate />
        <div className="deco" style={{ fontSize: 76, fontWeight: 900, margin: '6px 0 0', color: win ? 'var(--seal)' : 'var(--ink-soft)' }}>{win ? 'Victory' : 'Defeat'}</div>
        <div style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 20, color: 'var(--ink-soft)' }}>{win ? 'History will remember your legion.' : 'The chronicles record a noble loss.'}</div>
      </div>
      <div className="result-grid" style={{ marginTop: 30 }}>
        <div className="res-you">
          <RailTitle color="var(--c-EASIA)">Your Legion</RailTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
            {D.POSITIONS.map((p, i) => <FigureRow key={p.key} fig={player.squad[p.key]} positionAbbr={p.abbr} animate delay={i * 50} />)}
          </div>
        </div>
        <div className="res-card">
          <ResultCard player={player} enemy={enemy} battleground={battleground} win={win} grade={grade} />
          <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
            <button className="btn btn-primary" style={{ flex: 2 }}>⤴ Share the Chronicle</button>
            <button className="btn btn-ghost" style={{ flex: 1 }} onClick={onReplay}>New War</button>
          </div>
        </div>
        <div className="res-foe">
          <RailTitle color="var(--seal)">Enemy Roster Revealed</RailTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
            {D.POSITIONS.map((p, i) => <FigureRow key={p.key} fig={enemy.squad[p.key]} positionAbbr={p.abbr} animate delay={i * 50} />)}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── APP ───────────────────────────────────────────────────────
function DesktopApp() {
  const [seed, setSeed] = dS(dSeed());
  const [screen, setScreen] = dS('intro');
  const [squad, setSquad] = dS({});
  const [scored, setScored] = dS(null);
  const battleground = D.BATTLEGROUNDS[seed % D.BATTLEGROUNDS.length];
  const [enemy, setEnemy] = dS(() => D.generateEnemy(seed, []));
  const enemyNames = D.squadList(enemy).map(f => f.name);
  const phaseIdx = { intro: 0, spin: 1, council: 2, battle: 3, result: 4 }[screen];

  function newWar() { const s = Math.floor(Math.random() * 1e6); setSeed(s); setEnemy(D.generateEnemy(s, [])); setSquad({}); setScored(null); setScreen('intro'); }
  function enterBattle() { setScored({ player: dBuild(squad, battleground, seed + 7), foe: dBuild(enemy, battleground, seed + 13) }); setScreen('battle'); }
  const rightLabel = screen === 'spin' ? `Rank ${Math.min(D.POSITIONS.filter(p => squad[p.key]).length + 1, 6)} / 6` : screen === 'intro' ? 'Muster your legion' : '';

  return (
    <div className="woa-desk">
      <div className="desk-wrap">
        <DBar phaseIdx={phaseIdx} battleground={battleground} right={rightLabel} />
        {screen === 'intro' && <DIntro battleground={battleground} enemy={enemy} onBegin={() => setScreen('spin')} />}
        {screen === 'spin' && <DSpin squad={squad} setSquad={setSquad} battleground={battleground} exclude={enemyNames} onComplete={() => setScreen('council')} />}
        {screen === 'council' && <DCouncil squad={squad} battleground={battleground} onMarch={enterBattle} />}
        {screen === 'battle' && scored && <DBattle player={scored.player} enemy={scored.foe} battleground={battleground} onResolve={() => setScreen('result')} />}
        {screen === 'result' && scored && <DResult player={scored.player} enemy={scored.foe} battleground={battleground} onReplay={newWar} />}
      </div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<DesktopApp />);
