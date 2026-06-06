const WD = window.WOA;
const {
  useState: useSd,
  useEffect: useEd
} = React;
const find = n => WD.ROSTER.find(f => f.name === n);
const DEMO = (() => {
  const squad = {
    commander: find('Qin Shi Huang'),
    strategist: find('Sun Tzu'),
    general: find('Hannibal Barca'),
    troops: find('Mongol Horsemen'),
    allies: find('Cleopatra VII'),
    ideology: find('Confucius')
  };
  const enemy = {
    commander: find('Genghis Khan'),
    strategist: find('Machiavelli'),
    general: find('Subotai'),
    troops: find('Viking Raiders'),
    allies: find('Marco Polo'),
    ideology: find('Karl Marx')
  };
  const bg = WD.BATTLEGROUNDS[1];
  const pr = WD.scoreSquad(squad, bg, 7),
    er = WD.scoreSquad(enemy, bg, 4);
  return {
    player: {
      squad,
      syn: pr.syn,
      bg: pr.bg,
      final: 91
    },
    foe: {
      squad: enemy,
      syn: er.syn,
      bg: er.bg,
      final: 85
    },
    bg
  };
})();
function Rule({
  w = 80,
  color = 'var(--gold)'
}) {
  return React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      justifyContent: 'center'
    }
  }, React.createElement("span", {
    style: {
      width: w,
      height: 2,
      background: `linear-gradient(90deg,transparent,${color})`
    }
  }), React.createElement("span", {
    style: {
      color,
      fontSize: 18
    }
  }, "\u2726"), React.createElement("span", {
    style: {
      width: w,
      height: 2,
      background: `linear-gradient(90deg,${color},transparent)`
    }
  }));
}
function Kicker({
  children,
  color = 'var(--seal)'
}) {
  return React.createElement("div", {
    style: {
      fontFamily: 'var(--display)',
      textTransform: 'uppercase',
      letterSpacing: '0.34em',
      fontSize: 22,
      fontWeight: 600,
      color
    }
  }, children);
}
function Slide({
  children,
  pad = 110
}) {
  return React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      padding: pad,
      boxSizing: 'border-box',
      background: 'radial-gradient(130% 90% at 50% -10%, #f3ecd9, #e4d8bc 70%, #d8c8a3)',
      color: 'var(--ink)',
      fontFamily: 'var(--serif)',
      overflow: 'hidden'
    }
  }, React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 34,
      border: '2px solid var(--line)',
      borderRadius: 4,
      pointerEvents: 'none'
    }
  }), React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 41,
      border: '1px solid rgba(176,138,46,0.5)',
      borderRadius: 3,
      pointerEvents: 'none'
    }
  }), React.createElement("div", {
    style: {
      position: 'relative',
      height: '100%',
      zIndex: 1
    }
  }, children));
}
function S1() {
  return React.createElement(Slide, null, React.createElement("div", {
    style: {
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center'
    }
  }, React.createElement(Sigil, {
    size: 120
  }), React.createElement("div", {
    className: "deco",
    style: {
      fontSize: 150,
      fontWeight: 900,
      letterSpacing: '0.03em',
      margin: '24px 0 6px',
      lineHeight: 0.95
    }
  }, "War of Ages"), React.createElement(Rule, {
    w: 140
  }), React.createElement("div", {
    style: {
      fontFamily: 'var(--serif)',
      fontStyle: 'italic',
      fontSize: 40,
      color: 'var(--ink-soft)',
      marginTop: 22
    }
  }, "Build your legion. Spin the wheel. Conquer history."), React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      textAlign: 'center'
    }
  }, React.createElement("span", {
    className: "caps",
    style: {
      fontSize: 18,
      color: 'var(--ink-faint)',
      letterSpacing: '0.28em'
    }
  }, "Product Concept \xB7 Illuminated War-Atlas Edition"))));
}
function S2() {
  const g = find('Mahatma Gandhi'),
    k = find('Genghis Khan');
  return React.createElement(Slide, null, React.createElement("div", {
    style: {
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      textAlign: 'center',
      alignItems: 'center'
    }
  }, React.createElement(Kicker, null, "The Premise"), React.createElement("div", {
    className: "disp",
    style: {
      fontSize: 78,
      lineHeight: 1.05,
      margin: '30px 0 14px',
      maxWidth: 1400
    }
  }, "\u201CHow did Gandhi's ideology defeat", React.createElement("br", null), "Genghis Khan's army, 61\u201358?\u201D"), React.createElement("div", {
    style: {
      fontFamily: 'var(--serif)',
      fontStyle: 'italic',
      fontSize: 36,
      color: 'var(--ink-soft)',
      maxWidth: 1180
    }
  }, "War of Ages turns history's greatest \u201Cwho would win\u201D debates into a sixty-second game \u2014 and a screenshot worth arguing over."), React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 70,
      marginTop: 64
    }
  }, React.createElement(Pillar, {
    fig: g,
    cap: "Reform \xB7 Ideology"
  }), React.createElement("div", {
    className: "deco",
    style: {
      fontSize: 60,
      fontWeight: 900,
      color: 'var(--ink-faint)'
    }
  }, "vs"), React.createElement(Pillar, {
    fig: k,
    cap: "Conqueror \xB7 Commander"
  }))));
}
function Pillar({
  fig,
  cap
}) {
  return React.createElement("div", {
    style: {
      textAlign: 'center'
    }
  }, React.createElement(Crest, {
    fig: fig,
    size: 120
  }), React.createElement("div", {
    className: "disp",
    style: {
      fontSize: 30,
      marginTop: 12
    }
  }, fig.name), React.createElement("div", {
    className: "label",
    style: {
      fontSize: 16,
      color: fig.regionInk
    }
  }, cap));
}
function S3() {
  const steps = [{
    n: 'I',
    t: 'Spin the Wheel',
    d: 'A compass of Regions and Eras spins to summon a historical figure for each rank.',
    icon: 'compass'
  }, {
    n: 'II',
    t: 'Assemble the Legion',
    d: 'Fill six military ranks — Commander to Ideology — placing each crest on the war map.',
    icon: 'crest'
  }, {
    n: 'III',
    t: 'March to War',
    d: 'Hidden synergies fire, the battle resolves, and a shareable chronicle is sealed.',
    icon: 'seal'
  }];
  return React.createElement(Slide, null, React.createElement("div", {
    style: {
      textAlign: 'center',
      marginTop: 6
    }
  }, React.createElement(Kicker, null, "The Loop"), React.createElement("div", {
    className: "disp",
    style: {
      fontSize: 64,
      marginTop: 10
    }
  }, "Three moves to conquest")), React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 48,
      marginTop: 76
    }
  }, steps.map(s => React.createElement("div", {
    key: s.n,
    className: "panel",
    style: {
      padding: '44px 38px',
      textAlign: 'center',
      minHeight: 440
    }
  }, React.createElement("div", {
    className: "frame-rule"
  }), React.createElement(StepIcon, {
    kind: s.icon
  }), React.createElement("div", {
    className: "deco",
    style: {
      fontSize: 30,
      fontWeight: 900,
      color: 'var(--gold)',
      margin: '18px 0 6px',
      letterSpacing: '0.1em'
    }
  }, s.n), React.createElement("div", {
    className: "disp",
    style: {
      fontSize: 38
    }
  }, s.t), React.createElement("div", {
    className: "hr-rule",
    style: {
      margin: '20px 0'
    }
  }), React.createElement("div", {
    style: {
      fontFamily: 'var(--serif)',
      fontSize: 26,
      color: 'var(--ink-soft)',
      lineHeight: 1.4
    }
  }, s.d)))));
}
function StepIcon({
  kind
}) {
  if (kind === 'compass') return React.createElement("svg", {
    width: "92",
    height: "92",
    viewBox: "0 0 40 40",
    style: {
      margin: '0 auto',
      display: 'block'
    }
  }, React.createElement("circle", {
    cx: "20",
    cy: "20",
    r: "17",
    fill: "#2a2017",
    stroke: "var(--gold)",
    strokeWidth: "1.6"
  }), React.createElement("path", {
    d: "M20,6 L24,20 L20,16 L16,20 Z",
    fill: "var(--seal-2)"
  }), React.createElement("path", {
    d: "M20,34 L16,20 L20,24 L24,20 Z",
    fill: "var(--gold)"
  }), React.createElement("circle", {
    cx: "20",
    cy: "20",
    r: "2.6",
    fill: "var(--gold-bright)"
  }));
  if (kind === 'crest') return React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      gap: 6
    }
  }, React.createElement(Crest, {
    fig: find('Sun Tzu'),
    size: 60
  }), React.createElement(Crest, {
    fig: find('Cleopatra VII'),
    size: 60
  }));
  return React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center'
    }
  }, React.createElement(WaxSeal, {
    grade: WD.gradeFor(91),
    size: 86
  }));
}
function S4() {
  return React.createElement(Slide, null, React.createElement("div", {
    style: {
      textAlign: 'center',
      marginTop: 6
    }
  }, React.createElement(Kicker, null, "The Squad"), React.createElement("div", {
    className: "disp",
    style: {
      fontSize: 64,
      marginTop: 10
    }
  }, "Six ranks, six roles")), React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 34,
      marginTop: 60
    }
  }, WD.POSITIONS.map(p => React.createElement("div", {
    key: p.key,
    className: "panel",
    style: {
      padding: '28px 30px',
      display: 'flex',
      gap: 22,
      alignItems: 'center',
      minHeight: 188
    }
  }, React.createElement(Crest, {
    dashed: true,
    placeholderAbbr: p.abbr,
    size: 76
  }), React.createElement("div", {
    style: {
      flex: 1
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      justifyContent: 'space-between'
    }
  }, React.createElement("span", {
    className: "disp",
    style: {
      fontSize: 34
    }
  }, p.name), React.createElement("span", {
    className: "disp",
    style: {
      fontSize: 26,
      color: 'var(--seal)'
    }
  }, Math.round(p.weight * 100), "%")), React.createElement("div", {
    style: {
      fontFamily: 'var(--serif)',
      fontStyle: 'italic',
      fontSize: 23,
      color: 'var(--ink-soft)',
      marginTop: 4,
      lineHeight: 1.3
    }
  }, p.blurb))))));
}
function S5() {
  const roster = ['Genghis Khan', 'Sun Tzu', 'Hannibal Barca', 'Cleopatra VII', 'Saladin', 'Mahatma Gandhi'].map(find);
  const syn = WD.SYNERGY_DEFS.filter(s => ['Dragon Court', 'Steppe Riders', 'Silk Road Pact', 'Mandate of Heaven', "Warlord's Gambit"].includes(s.name));
  return React.createElement(Slide, null, React.createElement("div", {
    style: {
      textAlign: 'center',
      marginTop: 6
    }
  }, React.createElement(Kicker, null, "Depth"), React.createElement("div", {
    className: "disp",
    style: {
      fontSize: 60,
      marginTop: 8
    }
  }, "A global roster, secret synergies")), React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 70,
      marginTop: 56
    }
  }, React.createElement("div", null, React.createElement("div", {
    className: "caps",
    style: {
      fontSize: 22,
      marginBottom: 20
    }
  }, "The Roster"), React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, roster.map(f => React.createElement("div", {
    key: f.name,
    className: "panel",
    style: {
      padding: '12px 16px',
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      borderLeft: `5px solid ${f.regionInk}`
    }
  }, React.createElement(Crest, {
    fig: f,
    size: 48
  }), React.createElement("div", {
    style: {
      flex: 1
    }
  }, React.createElement("div", {
    className: "disp",
    style: {
      fontSize: 27
    }
  }, f.name), React.createElement("div", {
    style: {
      fontFamily: 'var(--serif)',
      fontStyle: 'italic',
      fontSize: 20,
      color: 'var(--ink-soft)'
    }
  }, f.regionName, " \xB7 ", f.eraName, " \xB7 ", f.tier)))))), React.createElement("div", null, React.createElement("div", {
    className: "caps",
    style: {
      fontSize: 22,
      marginBottom: 20,
      color: 'var(--seal)'
    }
  }, "Hidden Synergies"), React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, syn.map(s => React.createElement("div", {
    key: s.name,
    className: "panel",
    style: {
      padding: '14px 18px',
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      borderLeft: '5px solid var(--gold)'
    }
  }, React.createElement("div", {
    style: {
      flex: 1
    }
  }, React.createElement("div", {
    className: "disp",
    style: {
      fontSize: 27
    }
  }, s.name), React.createElement("div", {
    style: {
      fontFamily: 'var(--serif)',
      fontStyle: 'italic',
      fontSize: 20,
      color: 'var(--ink-soft)'
    }
  }, s.note)), React.createElement("div", {
    className: "disp",
    style: {
      fontSize: 30,
      color: s.pct > 0 ? 'var(--c-EASIA)' : 'var(--seal)'
    }
  }, s.pct > 0 ? '+' : '', s.pct, "%")))))));
}
function S6() {
  const grade = WD.gradeFor(DEMO.player.final);
  return React.createElement(Slide, null, React.createElement("div", {
    style: {
      height: '100%',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 80,
      alignItems: 'center'
    }
  }, React.createElement("div", null, React.createElement(Kicker, null, "The Viral Payoff"), React.createElement("div", {
    className: "disp",
    style: {
      fontSize: 66,
      lineHeight: 1.04,
      margin: '20px 0 24px'
    }
  }, "Every war ends in a chronicle"), React.createElement("div", {
    style: {
      fontFamily: 'var(--serif)',
      fontSize: 30,
      color: 'var(--ink-soft)',
      lineHeight: 1.5,
      maxWidth: 640
    }
  }, "Both armies, the final score, and the synergies that decided it \u2014 auto-sealed into a card built for sharing. Outcomes are tuned to surprise, so the debate spreads for you."), React.createElement("div", {
    style: {
      marginTop: 34,
      display: 'flex',
      gap: 14,
      flexWrap: 'wrap'
    }
  }, ['One-tap share', 'Daily battlefield', 'Debate by design'].map(t => React.createElement("span", {
    key: t,
    style: {
      fontFamily: 'var(--display)',
      textTransform: 'uppercase',
      letterSpacing: '0.14em',
      fontSize: 19,
      color: 'var(--ink)',
      border: '1px solid var(--panel-edge)',
      background: 'var(--panel)',
      padding: '10px 18px',
      borderRadius: 3
    }
  }, t)))), React.createElement("div", {
    style: {
      transform: 'scale(1.5)',
      transformOrigin: 'center'
    }
  }, React.createElement(ResultCard, {
    player: DEMO.player,
    enemy: DEMO.foe,
    battleground: DEMO.bg,
    win: true,
    grade: grade
  }))));
}
const SLIDES = [S1, S2, S3, S4, S5, S6];
function Deck() {
  const [idx, setIdx] = useSd(0);
  const [scale, setScale] = useSd(1);
  useEd(() => {
    window.goToSlide = n => setIdx(Math.max(0, Math.min(SLIDES.length - 1, n)));
  }, []);
  useEd(() => {
    const fit = () => setScale(Math.min(window.innerWidth / 1920, window.innerHeight / 1080));
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);
  useEd(() => {
    const k = e => {
      if (e.key === 'ArrowRight') setIdx(i => Math.min(SLIDES.length - 1, i + 1));
      if (e.key === 'ArrowLeft') setIdx(i => Math.max(0, i - 1));
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, []);
  return React.createElement("div", {
    style: {
      width: '100vw',
      height: '100vh',
      background: '#1a140d',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden'
    }
  }, React.createElement("div", {
    className: "stage",
    style: {
      width: 1920,
      height: 1080,
      position: 'relative',
      transform: `scale(${scale})`,
      transformOrigin: 'center',
      boxShadow: '0 30px 80px rgba(0,0,0,0.5)'
    }
  }, SLIDES.map((S, i) => React.createElement("div", {
    key: i,
    className: 'slide' + (i === idx ? ' active' : ''),
    style: {
      position: 'absolute',
      inset: 0,
      display: i === idx ? 'block' : 'none'
    }
  }, React.createElement(S, null)))), React.createElement("div", {
    className: "deck-nav",
    style: {
      position: 'fixed',
      bottom: 18,
      left: '50%',
      transform: 'translateX(-50%)',
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      background: 'rgba(42,32,23,0.9)',
      padding: '8px 16px',
      borderRadius: 999,
      zIndex: 100
    }
  }, React.createElement("button", {
    onClick: () => setIdx(i => Math.max(0, i - 1)),
    style: navBtn
  }, "\u2039"), React.createElement("span", {
    style: {
      fontFamily: 'Georgia, serif',
      color: '#e7d3a8',
      fontSize: 14,
      letterSpacing: '0.1em'
    }
  }, idx + 1, " / ", SLIDES.length), React.createElement("button", {
    onClick: () => setIdx(i => Math.min(SLIDES.length - 1, i + 1)),
    style: navBtn
  }, "\u203A")));
}
const navBtn = {
  background: 'none',
  border: '1px solid #6e5418',
  color: '#e7d3a8',
  width: 30,
  height: 30,
  borderRadius: 999,
  cursor: 'pointer',
  fontSize: 18,
  lineHeight: 1
};
ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(Deck, null));
