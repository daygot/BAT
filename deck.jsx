/* War of Ages — pitch deck (1920x1080, editable-PPTX friendly) */
const WD = window.WOA;
const { useState: useSd, useEffect: useEd } = React;

const find = n => WD.ROSTER.find(f => f.name === n);
const DEMO = (() => {
  const squad = { commander: find('Qin Shi Huang'), strategist: find('Sun Tzu'), general: find('Hannibal Barca'), troops: find('Mongol Horsemen'), allies: find('Cleopatra VII'), ideology: find('Confucius') };
  const enemy = { commander: find('Genghis Khan'), strategist: find('Machiavelli'), general: find('Subotai'), troops: find('Viking Raiders'), allies: find('Marco Polo'), ideology: find('Karl Marx') };
  const bg = WD.BATTLEGROUNDS[1];
  const pr = WD.scoreSquad(squad, bg, 7), er = WD.scoreSquad(enemy, bg, 4);
  return { player: { squad, syn: pr.syn, bg: pr.bg, final: 91 }, foe: { squad: enemy, syn: er.syn, bg: er.bg, final: 85 }, bg };
})();

function Rule({ w = 80, color = 'var(--gold)' }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, justifyContent: 'center' }}>
      <span style={{ width: w, height: 2, background: `linear-gradient(90deg,transparent,${color})` }} />
      <span style={{ color, fontSize: 18 }}>✦</span>
      <span style={{ width: w, height: 2, background: `linear-gradient(90deg,${color},transparent)` }} />
    </div>
  );
}
function Kicker({ children, color = 'var(--seal)' }) {
  return <div style={{ fontFamily: 'var(--display)', textTransform: 'uppercase', letterSpacing: '0.34em', fontSize: 22, fontWeight: 600, color }}>{children}</div>;
}

function Slide({ children, pad = 110 }) {
  return (
    <div style={{ position: 'absolute', inset: 0, padding: pad, boxSizing: 'border-box',
      background: 'radial-gradient(130% 90% at 50% -10%, #f3ecd9, #e4d8bc 70%, #d8c8a3)',
      color: 'var(--ink)', fontFamily: 'var(--serif)', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 34, border: '2px solid var(--line)', borderRadius: 4, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', inset: 41, border: '1px solid rgba(176,138,46,0.5)', borderRadius: 3, pointerEvents: 'none' }} />
      <div style={{ position: 'relative', height: '100%', zIndex: 1 }}>{children}</div>
    </div>
  );
}

// ── Slide 1 · Title ───────────────────────────────────────────
function S1() {
  return (
    <Slide>
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
        <Sigil size={120} />
        <div className="deco" style={{ fontSize: 150, fontWeight: 900, letterSpacing: '0.03em', margin: '24px 0 6px', lineHeight: 0.95 }}>War of Ages</div>
        <Rule w={140} />
        <div style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 40, color: 'var(--ink-soft)', marginTop: 22 }}>
          Build your legion. Spin the wheel. Conquer history.
        </div>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, textAlign: 'center' }}>
          <span className="caps" style={{ fontSize: 18, color: 'var(--ink-faint)', letterSpacing: '0.28em' }}>Product Concept · Illuminated War-Atlas Edition</span>
        </div>
      </div>
    </Slide>
  );
}

// ── Slide 2 · The premise ─────────────────────────────────────
function S2() {
  const g = find('Mahatma Gandhi'), k = find('Genghis Khan');
  return (
    <Slide>
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'center', alignItems: 'center' }}>
        <Kicker>The Premise</Kicker>
        <div className="disp" style={{ fontSize: 78, lineHeight: 1.05, margin: '30px 0 14px', maxWidth: 1400 }}>
          “How did Gandhi's ideology defeat<br />Genghis Khan's army, 61&ndash;58?”
        </div>
        <div style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 36, color: 'var(--ink-soft)', maxWidth: 1180 }}>
          War of Ages turns history's greatest “who would win” debates into a sixty-second game — and a screenshot worth arguing over.
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 70, marginTop: 64 }}>
          <Pillar fig={g} cap="Reform · Ideology" />
          <div className="deco" style={{ fontSize: 60, fontWeight: 900, color: 'var(--ink-faint)' }}>vs</div>
          <Pillar fig={k} cap="Conqueror · Commander" />
        </div>
      </div>
    </Slide>
  );
}
function Pillar({ fig, cap }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <Crest fig={fig} size={120} />
      <div className="disp" style={{ fontSize: 30, marginTop: 12 }}>{fig.name}</div>
      <div className="label" style={{ fontSize: 16, color: fig.regionInk }}>{cap}</div>
    </div>
  );
}

// ── Slide 3 · How to play ─────────────────────────────────────
function S3() {
  const steps = [
    { n: 'I', t: 'Spin the Wheel', d: 'A compass of Regions and Eras spins to summon a historical figure for each rank.', icon: 'compass' },
    { n: 'II', t: 'Assemble the Legion', d: 'Fill six military ranks — Commander to Ideology — placing each crest on the war map.', icon: 'crest' },
    { n: 'III', t: 'March to War', d: 'Hidden synergies fire, the battle resolves, and a shareable chronicle is sealed.', icon: 'seal' },
  ];
  return (
    <Slide>
      <div style={{ textAlign: 'center', marginTop: 6 }}>
        <Kicker>The Loop</Kicker>
        <div className="disp" style={{ fontSize: 64, marginTop: 10 }}>Three moves to conquest</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 48, marginTop: 76 }}>
        {steps.map(s => (
          <div key={s.n} className="panel" style={{ padding: '44px 38px', textAlign: 'center', minHeight: 440 }}>
            <div className="frame-rule" />
            <StepIcon kind={s.icon} />
            <div className="deco" style={{ fontSize: 30, fontWeight: 900, color: 'var(--gold)', margin: '18px 0 6px', letterSpacing: '0.1em' }}>{s.n}</div>
            <div className="disp" style={{ fontSize: 38 }}>{s.t}</div>
            <div className="hr-rule" style={{ margin: '20px 0' }} />
            <div style={{ fontFamily: 'var(--serif)', fontSize: 26, color: 'var(--ink-soft)', lineHeight: 1.4 }}>{s.d}</div>
          </div>
        ))}
      </div>
    </Slide>
  );
}
function StepIcon({ kind }) {
  if (kind === 'compass') return (
    <svg width="92" height="92" viewBox="0 0 40 40" style={{ margin: '0 auto', display: 'block' }}>
      <circle cx="20" cy="20" r="17" fill="#2a2017" stroke="var(--gold)" strokeWidth="1.6" />
      <path d="M20,6 L24,20 L20,16 L16,20 Z" fill="var(--seal-2)" /><path d="M20,34 L16,20 L20,24 L24,20 Z" fill="var(--gold)" />
      <circle cx="20" cy="20" r="2.6" fill="var(--gold-bright)" />
    </svg>
  );
  if (kind === 'crest') return <div style={{ display: 'flex', justifyContent: 'center', gap: 6 }}><Crest fig={find('Sun Tzu')} size={60} /><Crest fig={find('Cleopatra VII')} size={60} /></div>;
  return <div style={{ display: 'flex', justifyContent: 'center' }}><WaxSeal grade={WD.gradeFor(91)} size={86} /></div>;
}

// ── Slide 4 · The six ranks ───────────────────────────────────
function S4() {
  return (
    <Slide>
      <div style={{ textAlign: 'center', marginTop: 6 }}>
        <Kicker>The Squad</Kicker>
        <div className="disp" style={{ fontSize: 64, marginTop: 10 }}>Six ranks, six roles</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 34, marginTop: 60 }}>
        {WD.POSITIONS.map(p => (
          <div key={p.key} className="panel" style={{ padding: '28px 30px', display: 'flex', gap: 22, alignItems: 'center', minHeight: 188 }}>
            <Crest dashed placeholderAbbr={p.abbr} size={76} />
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
                <span className="disp" style={{ fontSize: 34 }}>{p.name}</span>
                <span className="disp" style={{ fontSize: 26, color: 'var(--seal)' }}>{Math.round(p.weight * 100)}%</span>
              </div>
              <div style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 23, color: 'var(--ink-soft)', marginTop: 4, lineHeight: 1.3 }}>{p.blurb}</div>
            </div>
          </div>
        ))}
      </div>
    </Slide>
  );
}

// ── Slide 5 · Roster & synergies ──────────────────────────────
function S5() {
  const roster = ['Genghis Khan', 'Sun Tzu', 'Hannibal Barca', 'Cleopatra VII', 'Saladin', 'Mahatma Gandhi'].map(find);
  const syn = WD.SYNERGY_DEFS.filter(s => ['Dragon Court', 'Steppe Riders', 'Silk Road Pact', 'Mandate of Heaven', "Warlord's Gambit"].includes(s.name));
  return (
    <Slide>
      <div style={{ textAlign: 'center', marginTop: 6 }}>
        <Kicker>Depth</Kicker>
        <div className="disp" style={{ fontSize: 60, marginTop: 8 }}>A global roster, secret synergies</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 70, marginTop: 56 }}>
        <div>
          <div className="caps" style={{ fontSize: 22, marginBottom: 20 }}>The Roster</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {roster.map(f => (
              <div key={f.name} className="panel" style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 16, borderLeft: `5px solid ${f.regionInk}` }}>
                <Crest fig={f} size={48} />
                <div style={{ flex: 1 }}>
                  <div className="disp" style={{ fontSize: 27 }}>{f.name}</div>
                  <div style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 20, color: 'var(--ink-soft)' }}>{f.regionName} · {f.eraName} · {f.tier}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className="caps" style={{ fontSize: 22, marginBottom: 20, color: 'var(--seal)' }}>Hidden Synergies</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {syn.map(s => (
              <div key={s.name} className="panel" style={{ padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 14, borderLeft: '5px solid var(--gold)' }}>
                <div style={{ flex: 1 }}>
                  <div className="disp" style={{ fontSize: 27 }}>{s.name}</div>
                  <div style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 20, color: 'var(--ink-soft)' }}>{s.note}</div>
                </div>
                <div className="disp" style={{ fontSize: 30, color: s.pct > 0 ? 'var(--c-EASIA)' : 'var(--seal)' }}>{s.pct > 0 ? '+' : ''}{s.pct}%</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Slide>
  );
}

// ── Slide 6 · Shareable chronicle ─────────────────────────────
function S6() {
  const grade = WD.gradeFor(DEMO.player.final);
  return (
    <Slide>
      <div style={{ height: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
        <div>
          <Kicker>The Viral Payoff</Kicker>
          <div className="disp" style={{ fontSize: 66, lineHeight: 1.04, margin: '20px 0 24px' }}>Every war ends in a chronicle</div>
          <div style={{ fontFamily: 'var(--serif)', fontSize: 30, color: 'var(--ink-soft)', lineHeight: 1.5, maxWidth: 640 }}>
            Both armies, the final score, and the synergies that decided it — auto-sealed into a card built for sharing. Outcomes are tuned to surprise, so the debate spreads for you.
          </div>
          <div style={{ marginTop: 34, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            {['One-tap share', 'Daily battlefield', 'Debate by design'].map(t => (
              <span key={t} style={{ fontFamily: 'var(--display)', textTransform: 'uppercase', letterSpacing: '0.14em', fontSize: 19, color: 'var(--ink)', border: '1px solid var(--panel-edge)', background: 'var(--panel)', padding: '10px 18px', borderRadius: 3 }}>{t}</span>
            ))}
          </div>
        </div>
        <div style={{ transform: 'scale(1.5)', transformOrigin: 'center' }}>
          <ResultCard player={DEMO.player} enemy={DEMO.foe} battleground={DEMO.bg} win grade={grade} />
        </div>
      </div>
    </Slide>
  );
}

const SLIDES = [S1, S2, S3, S4, S5, S6];

function Deck() {
  const [idx, setIdx] = useSd(0);
  const [scale, setScale] = useSd(1);
  useEd(() => { window.goToSlide = (n) => setIdx(Math.max(0, Math.min(SLIDES.length - 1, n))); }, []);
  useEd(() => {
    const fit = () => setScale(Math.min(window.innerWidth / 1920, window.innerHeight / 1080));
    fit(); window.addEventListener('resize', fit); return () => window.removeEventListener('resize', fit);
  }, []);
  useEd(() => {
    const k = (e) => { if (e.key === 'ArrowRight') setIdx(i => Math.min(SLIDES.length - 1, i + 1)); if (e.key === 'ArrowLeft') setIdx(i => Math.max(0, i - 1)); };
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  }, []);
  return (
    <div style={{ width: '100vw', height: '100vh', background: '#1a140d', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      <div className="stage" style={{ width: 1920, height: 1080, position: 'relative', transform: `scale(${scale})`, transformOrigin: 'center', boxShadow: '0 30px 80px rgba(0,0,0,0.5)' }}>
        {SLIDES.map((S, i) => (
          <div key={i} className={'slide' + (i === idx ? ' active' : '')} style={{ position: 'absolute', inset: 0, display: i === idx ? 'block' : 'none' }}>
            <S />
          </div>
        ))}
      </div>
      <div className="deck-nav" style={{ position: 'fixed', bottom: 18, left: '50%', transform: 'translateX(-50%)', display: 'flex', alignItems: 'center', gap: 16, background: 'rgba(42,32,23,0.9)', padding: '8px 16px', borderRadius: 999, zIndex: 100 }}>
        <button onClick={() => setIdx(i => Math.max(0, i - 1))} style={navBtn}>‹</button>
        <span style={{ fontFamily: 'Georgia, serif', color: '#e7d3a8', fontSize: 14, letterSpacing: '0.1em' }}>{idx + 1} / {SLIDES.length}</span>
        <button onClick={() => setIdx(i => Math.min(SLIDES.length - 1, i + 1))} style={navBtn}>›</button>
      </div>
    </div>
  );
}
const navBtn = { background: 'none', border: '1px solid #6e5418', color: '#e7d3a8', width: 30, height: 30, borderRadius: 999, cursor: 'pointer', fontSize: 18, lineHeight: 1 };
ReactDOM.createRoot(document.getElementById('root')).render(<Deck />);
