/* War of Ages — result-card direction explorations (design canvas) */
const W2 = window.WOA;

// fixed, debate-baity demo matchup (shared across all three cards)
function demoMatch() {
  const byName = n => W2.ROSTER.find(f => f.name === n);
  const squad = {
    commander: byName('Qin Shi Huang'), strategist: byName('Sun Tzu'),
    general: byName('Hannibal Barca'), troops: byName('Mongol Horsemen'),
    allies: byName('Cleopatra VII'), ideology: byName('Confucius'),
  };
  const enemy = {
    commander: byName('Genghis Khan'), strategist: byName('Machiavelli'),
    general: byName('Subotai'), troops: byName('Viking Raiders'),
    allies: byName('Marco Polo'), ideology: byName('Karl Marx'),
  };
  const bg = W2.BATTLEGROUNDS[1]; // Dense Jungle
  const pr = W2.scoreSquad(squad, bg, 7), er = W2.scoreSquad(enemy, bg, 4);
  const player = { squad, base: Math.round(pr.base), syn: pr.syn, bg: pr.bg, final: 91 };
  const foe = { squad: enemy, base: Math.round(er.base), syn: er.syn, bg: er.bg, final: 85 };
  return { player, foe, bg };
}
const M = demoMatch();

const rosterLine = sq => W2.POSITIONS.map(p => sq[p.key] && sq[p.key].name).filter(Boolean);

// ── A · Illuminated Codex (the in-app card) ──────────────────
function CardCodex() {
  const grade = W2.gradeFor(M.player.final);
  return <ResultCard player={M.player} enemy={M.foe} battleground={M.bg} win grade={grade} />;
}

// ── B · Versus Banner (punchy, social-first) ─────────────────
function CardVersus() {
  const grade = W2.gradeFor(M.player.final);
  const pc = M.player.squad.commander, ec = M.foe.squad.commander;
  return (
    <div style={{ borderRadius: 4, overflow: 'hidden', background: 'linear-gradient(170deg,#efe6cf,#ddcfaa)', border: '2px solid #6e5418', padding: 3 }}>
      <div style={{ border: '1px solid var(--gold)', borderRadius: 2, padding: '16px 14px' }}>
        <div style={{ textAlign: 'center' }}>
          <div className="label" style={{ fontSize: 8 }}>{M.bg.name} · Daily Battlefield</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: 6, marginTop: 12 }}>
          <div style={{ textAlign: 'center' }}>
            <Crest fig={pc} size={64} />
            <div className="disp" style={{ fontSize: 13, marginTop: 5, lineHeight: 1.05 }}>{pc.name}</div>
            <div className="label" style={{ fontSize: 7, color: 'var(--c-EASIA)' }}>Your Commander</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div className="deco" style={{ fontSize: 22, fontWeight: 900, color: 'var(--ink-faint)' }}>VS</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <Crest fig={ec} size={64} />
            <div className="disp" style={{ fontSize: 13, marginTop: 5, lineHeight: 1.05 }}>{ec.name}</div>
            <div className="label" style={{ fontSize: 7, color: 'var(--seal)' }}>Foe Commander</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, margin: '16px 0 6px' }}>
          <div className="disp" style={{ fontSize: 52, color: 'var(--seal)', lineHeight: 1 }}>{M.player.final}</div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <WaxSeal grade={grade} size={42} />
            <div className="deco" style={{ fontSize: 11, fontWeight: 900, color: 'var(--seal)', marginTop: 2 }}>VICTORY</div>
          </div>
          <div className="disp" style={{ fontSize: 52, color: 'var(--ink-soft)', lineHeight: 1 }}>{M.foe.final}</div>
        </div>
        <div style={{ background: 'linear-gradient(180deg,#2a2017,#3a2c1c)', borderRadius: 3, padding: '8px 10px', marginTop: 10, textAlign: 'center' }}>
          <span style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 11.5, color: '#e7d3a8' }}>
            “How did Genghis Khan lose to a wall of pikes and proverbs?”
          </span>
        </div>
        <div style={{ textAlign: 'center', marginTop: 10 }}>
          <span className="caps" style={{ fontSize: 7.5, color: 'var(--ink-faint)' }}>waroages.io · can you conquer history?</span>
        </div>
      </div>
    </div>
  );
}

// ── C · War Bulletin (antique newspaper clipping) ────────────
function CardBulletin() {
  const win = M.player.final >= M.foe.final;
  const grade = W2.gradeFor(M.player.final);
  return (
    <div style={{ background: '#efe7d0', border: '1px solid #b8a67e', borderRadius: 2, padding: '14px 16px', position: 'relative', boxShadow: '0 8px 24px rgba(60,40,16,0.3)' }}>
      {/* masthead */}
      <div style={{ textAlign: 'center', borderBottom: '3px double #2a2017', paddingBottom: 7 }}>
        <div className="deco" style={{ fontSize: 26, fontWeight: 900, letterSpacing: '0.02em', color: 'var(--ink)' }}>The War Chronicle</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--display)', fontSize: 7.5, letterSpacing: '0.12em', color: 'var(--ink-soft)', marginTop: 4, textTransform: 'uppercase' }}>
          <span>Vol. MMXXV</span><span>{M.bg.name} Front</span><span>No. 41</span>
        </div>
      </div>
      {/* headline */}
      <div style={{ textAlign: 'center', margin: '12px 0 4px' }}>
        <div className="disp" style={{ fontSize: 23, lineHeight: 1.02, color: 'var(--ink)' }}>Steppe Horde Routed<br />at the Jungle's Edge</div>
        <div style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 12, color: 'var(--ink-soft)', marginTop: 6 }}>
          Qin Shi Huang's legion holds the line as Confucian order steadies the ranks — final tally <b>91 to 85</b>.
        </div>
      </div>
      <div className="hr-rule" style={{ background: '#2a2017', margin: '8px 0 10px' }} />
      {/* columns */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1px 1fr', gap: 10 }}>
        <BulletinCol title="The Victors" names={rosterLine(M.player.squad)} accent="var(--c-EASIA)" />
        <div style={{ background: '#c2ad81' }} />
        <BulletinCol title="The Vanquished" names={rosterLine(M.foe.squad)} accent="var(--seal)" italic />
      </div>
      {/* tally box */}
      <div style={{ border: '2px solid #2a2017', marginTop: 11, padding: '7px 10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span className="caps" style={{ fontSize: 9 }}>Final Tally</span>
        <span className="disp" style={{ fontSize: 20, whiteSpace: 'nowrap' }}>{M.player.final} <span style={{ color: 'var(--ink-faint)' }}>—</span> {M.foe.final}</span>
      </div>
      <div style={{ textAlign: 'center', marginTop: 9 }}>
        <span className="caps" style={{ fontSize: 7.5, color: 'var(--ink-faint)' }}>waroages.io · printed by order of the council</span>
      </div>
      {/* seal stamp */}
      <div style={{ position: 'absolute', top: 64, right: 10, transform: 'rotate(8deg)' }}>
        <WaxSeal grade={win ? grade : { ...grade, color: '#8a795c' }} size={44} />
      </div>
    </div>
  );
}
function BulletinCol({ title, names, accent, italic }) {
  return (
    <div>
      <div className="label" style={{ fontSize: 7.5, color: accent, marginBottom: 5, borderBottom: '1px solid var(--line)', paddingBottom: 3 }}>{title}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        {names.map(n => (
          <span key={n} style={{ fontFamily: 'var(--serif)', fontSize: 10.5, color: 'var(--ink)', fontStyle: italic ? 'italic' : 'normal', lineHeight: 1.1 }}>{n}</span>
        ))}
      </div>
    </div>
  );
}

function VariationsApp() {
  return (
    <DesignCanvas>
      <DCSection id="cards" title="Result Card — Directions" subtitle="All in the illuminated war-atlas system. The shareable card is the virality hook — pick a direction (or mix).">
        <DCArtboard id="codex" label="A · Illuminated Codex (in-app)" width={400} height={520}>
          <div style={{ padding: 18, background: '#e6dabf', height: '100%', display: 'flex', alignItems: 'center' }}><div style={{ width: '100%' }}><CardCodex /></div></div>
        </DCArtboard>
        <DCArtboard id="versus" label="B · Versus Banner (social-first)" width={400} height={520}>
          <div style={{ padding: 18, background: '#e6dabf', height: '100%', display: 'flex', alignItems: 'center' }}><div style={{ width: '100%' }}><CardVersus /></div></div>
        </DCArtboard>
        <DCArtboard id="bulletin" label="C · War Bulletin (debate bait)" width={400} height={520}>
          <div style={{ padding: 18, background: '#e6dabf', height: '100%', display: 'flex', alignItems: 'center' }}><div style={{ width: '100%' }}><CardBulletin /></div></div>
        </DCArtboard>
      </DCSection>
    </DesignCanvas>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<VariationsApp />);
