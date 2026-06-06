const {
  useState: useStateB,
  useEffect: useEffectB,
  useRef: useRefB
} = React;
const WOAr = window.WOA;
function CouncilScreen({
  squad,
  battleground,
  onMarch
}) {
  const syn = WOAr.detectSynergies(squad);
  return React.createElement("div", {
    className: "woa-screen"
  }, React.createElement(TopBar, {
    left: "War Council",
    right: "Muster Complete"
  }), React.createElement(Banner, {
    sub: "Your legion stands assembled. Confirm the synergies, then march."
  }, "The War Council"), React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 7
    }
  }, WOAr.POSITIONS.map((p, i) => React.createElement("div", {
    key: p.key,
    style: {
      position: 'relative'
    }
  }, React.createElement("div", {
    style: {
      position: 'absolute',
      left: -2,
      top: '50%',
      transform: 'translateY(-50%)',
      zIndex: 3,
      fontFamily: 'var(--display)',
      fontSize: 7.5,
      fontWeight: 700,
      letterSpacing: '0.1em',
      writingMode: 'vertical-rl',
      color: 'var(--ink-faint)'
    }
  }, p.abbr), React.createElement("div", {
    style: {
      paddingLeft: 8
    }
  }, React.createElement(FigureRow, {
    fig: squad[p.key],
    positionAbbr: p.abbr,
    animate: true,
    delay: i * 70
  }))))), React.createElement("div", {
    style: {
      marginTop: 18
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
      fontSize: 11
    }
  }, "Confirmed Synergies"), React.createElement("span", {
    style: {
      flex: 1,
      height: 1,
      background: 'var(--line)'
    }
  }), React.createElement("span", {
    className: "disp",
    style: {
      fontSize: 13,
      color: 'var(--seal)'
    }
  }, syn.length)), syn.length === 0 && React.createElement("div", {
    style: {
      fontFamily: 'var(--serif)',
      fontStyle: 'italic',
      fontSize: 13,
      color: 'var(--ink-faint)',
      textAlign: 'center',
      padding: '6px 0'
    }
  }, "No synergies stirred \u2014 your legion fights on raw merit."), React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 7
    }
  }, syn.map((s, i) => React.createElement(SynergyRow, {
    key: s.name,
    s: s,
    delay: i * 80
  })))), React.createElement("div", {
    style: {
      marginTop: 22,
      paddingBottom: 6
    }
  }, React.createElement("button", {
    className: "btn btn-primary",
    style: {
      width: '100%',
      fontSize: 17,
      padding: '17px'
    },
    onClick: onMarch
  }, "\u2694 March to War")));
}
function SynergyRow({
  s,
  delay = 0,
  fired
}) {
  const colors = {
    buff: 'var(--c-EASIA)',
    risk: 'var(--gold)',
    penalty: 'var(--seal)'
  };
  const c = colors[s.kind] || 'var(--ink-soft)';
  return React.createElement("div", {
    className: "panel",
    style: {
      padding: '8px 12px',
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      borderLeft: `4px solid ${c}`,
      animation: `woaTick 0.4s ease both`,
      animationDelay: `${delay}ms`,
      boxShadow: fired ? `0 0 0 2px ${hexA('#d4af4f', 0.5)}` : undefined
    }
  }, React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, React.createElement("div", {
    className: "disp",
    style: {
      fontSize: 14.5,
      color: 'var(--ink)'
    }
  }, s.name), React.createElement("div", {
    style: {
      fontFamily: 'var(--serif)',
      fontStyle: 'italic',
      fontSize: 11.5,
      color: 'var(--ink-soft)'
    }
  }, s.note)), React.createElement("div", {
    className: "disp",
    style: {
      fontSize: 18,
      color: c,
      whiteSpace: 'nowrap'
    }
  }, s.pct > 0 ? '+' : '', s.pct, "%"));
}
function BattleScreen({
  player,
  enemy,
  battleground,
  onResolve
}) {
  const [pScore, setPScore] = useStateB(0);
  const [eScore, setEScore] = useStateB(0);
  const [log, setLog] = useStateB([]);
  const [done, setDone] = useStateB(false);
  const [shake, setShake] = useStateB(false);
  const timers = useRefB([]);
  useEffectB(() => () => timers.current.forEach(clearTimeout), []);
  useEffectB(() => {
    const T = (fn, t) => timers.current.push(setTimeout(fn, t));
    animate(setPScore, 0, player.base, 1100, 200);
    animate(setEScore, 0, enemy.base, 1100, 400);
    let t = 1500;
    player.syn.forEach(s => {
      T(() => {
        setLog(l => [...l, {
          side: 'you',
          ...s
        }]);
        setShake(true);
        T2(() => setShake(false), 240);
      }, t);
      t += 760;
    });
    const bgPct = Math.round((player.bg - 1) * 100);
    if (bgPct !== 0) {
      T(() => setLog(l => [...l, {
        side: 'field',
        name: battleground.name,
        pct: bgPct,
        kind: bgPct >= 0 ? 'buff' : 'penalty',
        note: 'Battleground modifier'
      }]), t);
      t += 700;
    }
    T(() => {
      animate(setPScore, player.base, player.final, 900, 0);
      animate(setEScore, enemy.base, enemy.final, 900, 0);
    }, t);
    t += 1100;
    T(() => setDone(true), t);
    function T2(fn, tt) {
      timers.current.push(setTimeout(fn, tt));
    }
  }, []);
  function animate(setter, from, to, dur, delay) {
    timers.current.push(setTimeout(() => {
      const start = performance.now();
      const step = now => {
        const k = Math.min(1, (now - start) / dur);
        const e = 1 - Math.pow(1 - k, 3);
        setter(Math.round(from + (to - from) * e));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, delay));
  }
  return React.createElement("div", {
    className: "woa-screen",
    style: {
      justifyContent: 'flex-start'
    }
  }, React.createElement(TopBar, {
    left: "The Clash",
    right: battleground.name
  }), React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: 6
    }
  }, React.createElement("div", {
    className: "deco",
    style: {
      fontSize: 22,
      fontWeight: 900,
      color: 'var(--seal)',
      animation: 'woaPop 0.5s ease both'
    }
  }, "\u2694 The Battle is Joined \u2694")), React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr auto 1fr',
      alignItems: 'center',
      gap: 8,
      marginTop: 8
    }
  }, React.createElement(ScoreColumn, {
    label: "Your Legion",
    score: pScore,
    ink: "var(--c-EASIA)",
    shake: shake,
    lead: pScore >= eScore
  }), React.createElement("div", {
    className: "disp",
    style: {
      fontSize: 20,
      color: 'var(--ink-faint)'
    }
  }, "vs"), React.createElement(ScoreColumn, {
    label: "The Enemy",
    score: eScore,
    ink: "var(--seal)",
    align: "right",
    lead: eScore > pScore
  })), React.createElement("div", {
    className: "panel",
    style: {
      marginTop: 16,
      padding: 12,
      minHeight: 168
    }
  }, React.createElement("div", {
    className: "frame-rule"
  }), React.createElement("div", {
    className: "label",
    style: {
      textAlign: 'center',
      marginBottom: 8
    }
  }, "Dispatches from the Field"), React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 7
    }
  }, log.length === 0 && React.createElement("div", {
    style: {
      fontFamily: 'var(--serif)',
      fontStyle: 'italic',
      color: 'var(--ink-faint)',
      textAlign: 'center',
      fontSize: 13,
      padding: '20px 0'
    }
  }, "The armies take the field\u2026"), log.map((e, i) => React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 9,
      animation: 'woaTick 0.4s ease both',
      padding: '6px 9px',
      borderRadius: 3,
      background: 'rgba(255,250,235,0.5)',
      border: '1px solid var(--line)'
    }
  }, React.createElement("span", {
    style: {
      fontFamily: 'var(--display)',
      fontSize: 8,
      fontWeight: 700,
      letterSpacing: '0.1em',
      color: e.side === 'field' ? 'var(--gold)' : 'var(--c-EASIA)',
      textTransform: 'uppercase'
    }
  }, e.side === 'field' ? '⬡ Field' : '✦ You'), React.createElement("span", {
    className: "disp",
    style: {
      flex: 1,
      fontSize: 14
    }
  }, e.name), React.createElement("span", {
    className: "disp",
    style: {
      fontSize: 15,
      color: e.pct >= 0 ? 'var(--c-EASIA)' : 'var(--seal)'
    }
  }, e.pct > 0 ? '+' : '', e.pct, "%"))))), React.createElement("div", {
    style: {
      marginTop: 20
    }
  }, done ? React.createElement("button", {
    className: "btn btn-primary",
    style: {
      width: '100%',
      animation: 'woaPop 0.4s ease both'
    },
    onClick: onResolve
  }, "Reveal the Verdict \u2726") : React.createElement("button", {
    className: "btn btn-ghost",
    style: {
      width: '100%',
      opacity: 0.7
    },
    disabled: true
  }, "The dust has not yet settled\u2026")));
}
function ScoreColumn({
  label,
  score,
  ink,
  align,
  shake,
  lead
}) {
  return React.createElement("div", {
    style: {
      textAlign: align === 'right' ? 'right' : 'left'
    }
  }, React.createElement("div", {
    className: "label",
    style: {
      fontSize: 9
    }
  }, label), React.createElement("div", {
    className: "disp",
    style: {
      fontSize: 52,
      color: ink,
      lineHeight: 1,
      animation: shake ? 'woaPop 0.24s ease' : 'none',
      textShadow: lead ? '0 2px 8px rgba(176,138,46,0.25)' : 'none'
    }
  }, score));
}
function ResultScreen({
  player,
  enemy,
  battleground,
  onReplay,
  onShare
}) {
  const win = player.final >= enemy.final;
  const grade = WOAr.gradeFor(player.final);
  const cardRef = useRefB(null);
  return React.createElement("div", {
    className: "woa-screen",
    style: {
      paddingTop: 50
    }
  }, React.createElement("div", {
    style: {
      textAlign: 'center',
      animation: 'woaFadeUp 0.5s ease both'
    }
  }, React.createElement(WaxSeal, {
    grade: win ? grade : {
      letter: grade.letter,
      label: grade.label,
      color: '#6b5d48'
    },
    size: 78,
    animate: true
  }), React.createElement("div", {
    className: "deco",
    style: {
      fontSize: 38,
      fontWeight: 900,
      margin: '6px 0 0',
      color: win ? 'var(--seal)' : 'var(--ink-soft)'
    }
  }, win ? 'Victory' : 'Defeat'), React.createElement("div", {
    style: {
      fontFamily: 'var(--serif)',
      fontStyle: 'italic',
      fontSize: 14,
      color: 'var(--ink-soft)'
    }
  }, win ? 'History will remember your legion.' : 'The chronicles record a noble loss.')), React.createElement("div", {
    style: {
      marginTop: 16
    }
  }, React.createElement(ResultCard, {
    ref: cardRef,
    player: player,
    enemy: enemy,
    battleground: battleground,
    win: win,
    grade: grade
  })), React.createElement("div", {
    style: {
      display: 'flex',
      gap: 9,
      marginTop: 16
    }
  }, React.createElement("button", {
    className: "btn btn-primary",
    style: {
      flex: 2
    },
    onClick: onShare
  }, "\u2934 Share the Chronicle"), React.createElement("button", {
    className: "btn btn-ghost",
    style: {
      flex: 1
    },
    onClick: onReplay
  }, "New War")), React.createElement("div", {
    style: {
      marginTop: 20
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
      color: 'var(--seal)'
    }
  }, "Enemy Roster Revealed"), React.createElement("span", {
    style: {
      flex: 1,
      height: 1,
      background: 'var(--line)'
    }
  })), React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 7
    }
  }, WOAr.POSITIONS.map((p, i) => React.createElement(FigureRow, {
    key: p.key,
    fig: enemy.squad[p.key],
    positionAbbr: p.abbr,
    animate: true,
    delay: i * 60
  })))));
}
const ResultCard = React.forwardRef(function ResultCard({
  player,
  enemy,
  battleground,
  win,
  grade
}, ref) {
  const synShown = player.syn.slice(0, 3);
  return React.createElement("div", {
    ref: ref,
    style: {
      position: 'relative',
      borderRadius: 4,
      overflow: 'hidden',
      background: 'linear-gradient(170deg, #efe6cf 0%, #e2d3ad 100%)',
      border: '2px solid #6e5418',
      boxShadow: '0 10px 30px rgba(60,40,16,0.35)',
      padding: 3
    }
  }, React.createElement("div", {
    style: {
      border: '1px solid var(--gold)',
      borderRadius: 2,
      padding: '16px 15px 14px',
      position: 'relative'
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start'
    }
  }, React.createElement("div", null, React.createElement("div", {
    className: "deco",
    style: {
      fontSize: 17,
      fontWeight: 900,
      color: 'var(--ink)',
      lineHeight: 1
    }
  }, "War of Ages"), React.createElement("div", {
    className: "label",
    style: {
      fontSize: 8,
      marginTop: 2
    }
  }, battleground.name, " \xB7 Daily Battlefield")), React.createElement(Sigil, {
    size: 28
  })), React.createElement("div", {
    className: "hr-rule",
    style: {
      margin: '10px 0'
    }
  }), React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr auto 1fr',
      alignItems: 'center',
      textAlign: 'center'
    }
  }, React.createElement("div", null, React.createElement("div", {
    className: "label",
    style: {
      fontSize: 8
    }
  }, "You"), React.createElement("div", {
    className: "disp",
    style: {
      fontSize: 44,
      color: win ? 'var(--seal)' : 'var(--ink-soft)',
      lineHeight: 1
    }
  }, Math.round(player.final))), React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 3
    }
  }, React.createElement("div", {
    className: "deco",
    style: {
      fontSize: 12,
      fontWeight: 900,
      color: win ? 'var(--seal)' : 'var(--ink-soft)'
    }
  }, win ? 'WON' : 'LOST'), React.createElement(WaxSeal, {
    grade: win ? grade : {
      letter: grade.letter,
      label: grade.label,
      color: '#8a795c'
    },
    size: 40
  })), React.createElement("div", null, React.createElement("div", {
    className: "label",
    style: {
      fontSize: 8
    }
  }, "Foe"), React.createElement("div", {
    className: "disp",
    style: {
      fontSize: 44,
      color: 'var(--ink-soft)',
      lineHeight: 1
    }
  }, Math.round(enemy.final)))), React.createElement("div", {
    className: "hr-rule",
    style: {
      margin: '12px 0 10px'
    }
  }), React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 10
    }
  }, React.createElement(ArmyStrip, {
    title: "Your Legion",
    squad: player.squad
  }), React.createElement(ArmyStrip, {
    title: "The Enemy",
    squad: enemy.squad,
    muted: true
  })), synShown.length > 0 && React.createElement("div", {
    style: {
      marginTop: 12,
      padding: '8px 10px',
      background: 'linear-gradient(180deg,#2a2017,#3a2c1c)',
      borderRadius: 3
    }
  }, React.createElement("div", {
    className: "label",
    style: {
      fontSize: 7.5,
      color: 'var(--gold-bright)',
      marginBottom: 4
    }
  }, "Synergies Fired"), React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 6
    }
  }, synShown.map(s => React.createElement("span", {
    key: s.name,
    style: {
      fontFamily: 'var(--display)',
      fontSize: 9,
      fontWeight: 600,
      color: '#e7d3a8'
    }
  }, s.name, " ", React.createElement("span", {
    style: {
      color: '#9fd1a8'
    }
  }, s.pct > 0 ? '+' : '', s.pct, "%"))))), React.createElement("div", {
    style: {
      textAlign: 'center',
      marginTop: 11
    }
  }, React.createElement("span", {
    style: {
      fontFamily: 'var(--serif)',
      fontStyle: 'italic',
      fontSize: 11,
      color: 'var(--ink-soft)'
    }
  }, "\u201C", win ? quoteWin(player) : quoteLoss(enemy), "\u201D")), React.createElement("div", {
    style: {
      textAlign: 'center',
      marginTop: 8
    }
  }, React.createElement("span", {
    className: "caps",
    style: {
      fontSize: 8,
      color: 'var(--ink-faint)'
    }
  }, "waroages.io \xB7 can you conquer history?"))));
});
function ArmyStrip({
  title,
  squad,
  muted
}) {
  return React.createElement("div", null, React.createElement("div", {
    className: "label",
    style: {
      fontSize: 7.5,
      marginBottom: 5,
      color: muted ? 'var(--seal)' : 'var(--c-EASIA)'
    }
  }, title), React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4
    }
  }, WOAr.POSITIONS.map(p => {
    const f = squad[p.key];
    return React.createElement("div", {
      key: p.key,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 6
      }
    }, React.createElement(Crest, {
      fig: f,
      size: 18,
      dim: muted
    }), React.createElement("span", {
      style: {
        fontFamily: 'var(--serif)',
        fontSize: 10,
        lineHeight: 1.08,
        color: 'var(--ink)',
        fontStyle: muted ? 'italic' : 'normal',
        fontWeight: 500
      }
    }, f ? f.name : '—'));
  })));
}
function quoteWin(p) {
  const star = WOAr.POSITIONS.map(x => p.squad[x.key]).filter(Boolean).sort((a, b) => b.pr - a.pr)[0];
  return `${star.name} led ${Math.round(p.final)} souls to glory.`;
}
function quoteLoss(e) {
  const star = WOAr.POSITIONS.map(x => e.squad[x.key]).filter(Boolean).sort((a, b) => b.pr - a.pr)[0];
  return `${star.name}'s host proved one rank too strong.`;
}
Object.assign(window, {
  CouncilScreen,
  BattleScreen,
  ResultScreen,
  ResultCard
});
