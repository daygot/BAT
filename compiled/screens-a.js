const {
  useState: useStateA,
  useEffect: useEffectA,
  useRef: useRefA
} = React;
const WOAs = window.WOA;
function TopBar({
  left,
  right
}) {
  return React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 16
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 9
    }
  }, React.createElement(Sigil, {
    size: 30
  }), React.createElement("span", {
    className: "disp",
    style: {
      fontSize: 15,
      letterSpacing: '0.08em'
    }
  }, left || 'War of Ages')), React.createElement("div", {
    className: "label",
    style: {
      fontSize: 9.5
    }
  }, right));
}
function Sigil({
  size = 30
}) {
  return React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 40 40"
  }, React.createElement("circle", {
    cx: "20",
    cy: "20",
    r: "18.5",
    fill: "#2a2017",
    stroke: "var(--gold)",
    strokeWidth: "1.5"
  }), React.createElement("path", {
    d: "M20,7 L24,18 L20,15 L16,18 Z",
    fill: "var(--seal-2)"
  }), React.createElement("path", {
    d: "M20,33 L16,22 L20,25 L24,22 Z",
    fill: "var(--gold)"
  }), React.createElement("circle", {
    cx: "20",
    cy: "20",
    r: "2.4",
    fill: "var(--gold-bright)"
  }));
}
function IntroScreen({
  battleground,
  enemy,
  onBegin
}) {
  const reveal = ['commander', 'strategist', 'ideology'];
  return React.createElement("div", {
    className: "woa-screen"
  }, React.createElement("div", {
    style: {
      textAlign: 'center',
      marginTop: 6,
      animation: 'woaFadeUp 0.6s ease both'
    }
  }, React.createElement(Sigil, {
    size: 50
  }), React.createElement("div", {
    className: "deco",
    style: {
      fontSize: 33,
      fontWeight: 900,
      letterSpacing: '0.04em',
      margin: '8px 0 0',
      color: 'var(--ink)'
    }
  }, "War of Ages"), React.createElement("div", {
    style: {
      fontFamily: 'var(--serif)',
      fontStyle: 'italic',
      fontSize: 14,
      color: 'var(--ink-soft)',
      marginTop: 2
    }
  }, "Assemble a legion across history.")), React.createElement("div", {
    className: "panel",
    style: {
      marginTop: 20,
      padding: 16,
      textAlign: 'center',
      animation: 'woaFadeUp 0.6s ease 0.1s both'
    }
  }, React.createElement("div", {
    className: "frame-rule"
  }), React.createElement("div", {
    className: "label",
    style: {
      marginBottom: 6
    }
  }, "Today's Battleground"), React.createElement("div", {
    className: "disp",
    style: {
      fontSize: 27,
      color: 'var(--seal)'
    }
  }, battleground.name), React.createElement("div", {
    style: {
      fontFamily: 'var(--serif)',
      fontStyle: 'italic',
      fontSize: 13.5,
      color: 'var(--ink-soft)',
      margin: '4px 14px 12px'
    }
  }, battleground.terrain), React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      justifyContent: 'center',
      flexWrap: 'wrap'
    }
  }, React.createElement("span", {
    style: {
      ...pillA,
      color: 'var(--c-EASIA)',
      borderColor: hexA('#3f7d5a', 0.5)
    }
  }, "\u25B2 ", battleground.buff), React.createElement("span", {
    style: {
      ...pillA,
      color: 'var(--seal)',
      borderColor: hexA('#8f2d22', 0.5)
    }
  }, "\u25BC ", battleground.debuff))), React.createElement("div", {
    style: {
      marginTop: 18,
      animation: 'woaFadeUp 0.6s ease 0.2s both'
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginBottom: 9
    }
  }, React.createElement("span", {
    className: "caps",
    style: {
      fontSize: 11,
      color: 'var(--ink)'
    }
  }, "The Enemy Musters"), React.createElement("span", {
    style: {
      flex: 1,
      height: 1,
      background: 'var(--line)'
    }
  }), React.createElement("span", {
    style: {
      fontFamily: 'var(--serif)',
      fontStyle: 'italic',
      fontSize: 11.5,
      color: 'var(--ink-faint)'
    }
  }, "3 of 6 sighted")), React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, WOAs.POSITIONS.map(p => React.createElement(FigureRow, {
    key: p.key,
    fig: enemy[p.key],
    positionAbbr: p.abbr,
    hidden: !reveal.includes(p.key)
  })))), React.createElement("div", {
    style: {
      marginTop: 'auto',
      paddingTop: 22,
      animation: 'woaFadeUp 0.6s ease 0.3s both'
    }
  }, React.createElement("button", {
    className: "btn btn-primary",
    style: {
      width: '100%'
    },
    onClick: onBegin
  }, "Begin Campaign \u2726"), React.createElement("div", {
    style: {
      textAlign: 'center',
      fontFamily: 'var(--serif)',
      fontStyle: 'italic',
      fontSize: 12,
      color: 'var(--ink-faint)',
      marginTop: 9
    }
  }, "Spin the wheel of history. Fill all six ranks.")));
}
const pillA = {
  fontFamily: 'var(--display)',
  fontSize: 9,
  fontWeight: 600,
  textTransform: 'uppercase',
  letterSpacing: '0.08em',
  padding: '3px 8px',
  borderRadius: 2,
  border: '1px solid',
  background: 'rgba(255,250,235,0.5)'
};
function SpinScreen({
  squad,
  setSquad,
  battleground,
  exclude = [],
  onComplete
}) {
  const placedKeys = WOAs.POSITIONS.filter(p => squad[p.key]).map(p => p.key);
  const stepIndex = placedKeys.length;
  const pos = WOAs.POSITIONS[Math.min(stepIndex, 5)];
  const done = stepIndex >= 6;
  const [phase, setPhase] = useStateA('idle');
  const [regionRot, setRegionRot] = useStateA(0);
  const [eraRot, setEraRot] = useStateA(0);
  const [landed, setLanded] = useStateA({
    region: null,
    era: null
  });
  const [drawn, setDrawn] = useStateA(null);
  const [justPlaced, setJustPlaced] = useStateA(null);
  const [hint, setHint] = useStateA(null);
  const timers = useRefA([]);
  useEffectA(() => () => timers.current.forEach(clearTimeout), []);
  const regions = Object.values(WOAs.REGIONS);
  const eras = Object.values(WOAs.ERAS);
  function spin() {
    if (phase !== 'idle' || done) return;
    const used = WOAs.squadList(squad).map(f => f.name);
    let pool = WOAs.poolFor(pos.key).filter(f => !used.includes(f.name) && !exclude.includes(f.name));
    if (!pool.length) pool = WOAs.poolFor(pos.key);
    const fig = pool[Math.floor(Math.random() * pool.length)];
    const ri = regions.findIndex(r => r.key === fig.region);
    const ei = eras.findIndex(e => e.key === fig.era);
    const segR = 360 / regions.length,
      segE = 360 / eras.length;
    const targR = (-ri * segR % 360 + 360) % 360;
    const targE = (-ei * segE % 360 + 360) % 360;
    setRegionRot(r => r + 360 * 4 + ((targR - r % 360) % 360 + 360) % 360);
    setEraRot(r => r + 360 * 5 + ((targE - r % 360) % 360 + 360) % 360);
    setLanded({
      region: null,
      era: null
    });
    setDrawn(null);
    setHint(null);
    setPhase('spinning');
    timers.current.push(setTimeout(() => setLanded({
      region: fig.region,
      era: null
    }), 3200));
    timers.current.push(setTimeout(() => setLanded({
      region: fig.region,
      era: fig.era
    }), 3550));
    timers.current.push(setTimeout(() => {
      setDrawn(fig);
      setPhase('resolved');
    }, 3900));
  }
  function confirmPlace() {
    if (!drawn) return;
    const next = {
      ...squad,
      [pos.key]: drawn
    };
    const before = WOAs.detectSynergies(squad).length;
    const after = WOAs.detectSynergies(next);
    setSquad(next);
    setJustPlaced(pos.key);
    setDrawn(null);
    setPhase('idle');
    setLanded({
      region: null,
      era: null
    });
    if (after.length > before) {
      const fresh = after[after.length - 1];
      setHint(fresh);
      timers.current.push(setTimeout(() => setHint(null), 2600));
    }
    timers.current.push(setTimeout(() => setJustPlaced(null), 700));
    if (WOAs.POSITIONS.filter(p => next[p.key]).length >= 6) {
      timers.current.push(setTimeout(onComplete, 650));
    }
  }
  return React.createElement("div", {
    className: "woa-screen"
  }, React.createElement(TopBar, {
    left: "War of Ages",
    right: `Rank ${Math.min(stepIndex + 1, 6)} / 6`
  }), React.createElement(FormationBoard, {
    squad: squad,
    activePos: !done ? pos.key : null,
    justPlaced: justPlaced,
    battleground: battleground,
    height: 280
  }), !done && React.createElement("div", {
    style: {
      textAlign: 'center',
      margin: '14px 0 6px'
    }
  }, React.createElement("div", {
    className: "label"
  }, "Now drawing"), React.createElement("div", {
    className: "disp",
    style: {
      fontSize: 21,
      color: pos.key && 'var(--ink)'
    }
  }, "The ", pos.name), React.createElement("div", {
    style: {
      fontFamily: 'var(--serif)',
      fontStyle: 'italic',
      fontSize: 12.5,
      color: 'var(--ink-soft)'
    }
  }, pos.blurb)), React.createElement("div", {
    style: {
      position: 'relative',
      minHeight: 264,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, !drawn && React.createElement(CompassDial, {
    size: 236,
    regionRot: regionRot,
    eraRot: eraRot,
    spinning: phase === 'spinning',
    landedRegion: landed.region,
    landedEra: landed.era
  }), phase === 'spinning' && React.createElement("div", {
    className: "caps",
    style: {
      marginTop: 14,
      fontSize: 11,
      color: 'var(--seal)',
      animation: 'woaFloat 1s ease-in-out infinite'
    }
  }, landed.region ? landed.era ? 'Summoning…' : 'Era settling…' : 'The wheel turns…'), drawn && React.createElement("div", {
    style: {
      width: '100%',
      animation: 'woaPop 0.45s ease both'
    }
  }, React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: 8
    }
  }, React.createElement("span", {
    className: "caps",
    style: {
      fontSize: 10,
      color: 'var(--gold)'
    }
  }, "\u2726 Drawn from the ", WOAs.REGIONS[drawn.region].name, " \u2726")), React.createElement(FigureCard, {
    fig: drawn,
    positionName: `${pos.name} · ${drawn.eraName}`
  }))), hint && React.createElement("div", {
    style: {
      position: 'fixed',
      bottom: 96,
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 80,
      background: 'linear-gradient(180deg,#2a2017,#3a2c1c)',
      color: '#e7d3a8',
      padding: '8px 16px',
      borderRadius: 3,
      border: '1px solid var(--gold)',
      boxShadow: '0 6px 18px rgba(0,0,0,0.35)',
      animation: 'woaPop 0.4s ease both',
      textAlign: 'center',
      maxWidth: 280
    }
  }, React.createElement("div", {
    className: "caps",
    style: {
      fontSize: 10,
      color: 'var(--gold-bright)'
    }
  }, "Synergy Stirring"), React.createElement("div", {
    className: "disp",
    style: {
      fontSize: 15
    }
  }, hint.name, " ", React.createElement("span", {
    style: {
      color: '#9fd1a8'
    }
  }, hint.pct > 0 ? '+' : '', hint.pct, "%"))), React.createElement("div", {
    style: {
      marginTop: 12
    }
  }, phase === 'idle' && !done && React.createElement("button", {
    className: "btn btn-gold",
    style: {
      width: '100%'
    },
    onClick: spin
  }, "Spin the Wheel \u2014 ", pos.name), phase === 'spinning' && React.createElement("button", {
    className: "btn btn-ghost",
    style: {
      width: '100%',
      opacity: 0.6
    },
    disabled: true
  }, "Spinning\u2026"), phase === 'resolved' && drawn && React.createElement("button", {
    className: "btn btn-primary",
    style: {
      width: '100%'
    },
    onClick: confirmPlace
  }, "Take Position \u2726")));
}
Object.assign(window, {
  IntroScreen,
  SpinScreen,
  TopBar,
  Sigil
});
