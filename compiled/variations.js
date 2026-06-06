const W2 = window.WOA;
function demoMatch() {
  const byName = n => W2.ROSTER.find(f => f.name === n);
  const squad = {
    commander: byName('Qin Shi Huang'),
    strategist: byName('Sun Tzu'),
    general: byName('Hannibal Barca'),
    troops: byName('Mongol Horsemen'),
    allies: byName('Cleopatra VII'),
    ideology: byName('Confucius')
  };
  const enemy = {
    commander: byName('Genghis Khan'),
    strategist: byName('Machiavelli'),
    general: byName('Subotai'),
    troops: byName('Viking Raiders'),
    allies: byName('Marco Polo'),
    ideology: byName('Karl Marx')
  };
  const bg = W2.BATTLEGROUNDS[1];
  const pr = W2.scoreSquad(squad, bg, 7),
    er = W2.scoreSquad(enemy, bg, 4);
  const player = {
    squad,
    base: Math.round(pr.base),
    syn: pr.syn,
    bg: pr.bg,
    final: 91
  };
  const foe = {
    squad: enemy,
    base: Math.round(er.base),
    syn: er.syn,
    bg: er.bg,
    final: 85
  };
  return {
    player,
    foe,
    bg
  };
}
const M = demoMatch();
const rosterLine = sq => W2.POSITIONS.map(p => sq[p.key] && sq[p.key].name).filter(Boolean);
function CardCodex() {
  const grade = W2.gradeFor(M.player.final);
  return React.createElement(ResultCard, {
    player: M.player,
    enemy: M.foe,
    battleground: M.bg,
    win: true,
    grade: grade
  });
}
function CardVersus() {
  const grade = W2.gradeFor(M.player.final);
  const pc = M.player.squad.commander,
    ec = M.foe.squad.commander;
  return React.createElement("div", {
    style: {
      borderRadius: 4,
      overflow: 'hidden',
      background: 'linear-gradient(170deg,#efe6cf,#ddcfaa)',
      border: '2px solid #6e5418',
      padding: 3
    }
  }, React.createElement("div", {
    style: {
      border: '1px solid var(--gold)',
      borderRadius: 2,
      padding: '16px 14px'
    }
  }, React.createElement("div", {
    style: {
      textAlign: 'center'
    }
  }, React.createElement("div", {
    className: "label",
    style: {
      fontSize: 8
    }
  }, M.bg.name, " \xB7 Daily Battlefield")), React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr auto 1fr',
      alignItems: 'center',
      gap: 6,
      marginTop: 12
    }
  }, React.createElement("div", {
    style: {
      textAlign: 'center'
    }
  }, React.createElement(Crest, {
    fig: pc,
    size: 64
  }), React.createElement("div", {
    className: "disp",
    style: {
      fontSize: 13,
      marginTop: 5,
      lineHeight: 1.05
    }
  }, pc.name), React.createElement("div", {
    className: "label",
    style: {
      fontSize: 7,
      color: 'var(--c-EASIA)'
    }
  }, "Your Commander")), React.createElement("div", {
    style: {
      textAlign: 'center'
    }
  }, React.createElement("div", {
    className: "deco",
    style: {
      fontSize: 22,
      fontWeight: 900,
      color: 'var(--ink-faint)'
    }
  }, "VS")), React.createElement("div", {
    style: {
      textAlign: 'center'
    }
  }, React.createElement(Crest, {
    fig: ec,
    size: 64
  }), React.createElement("div", {
    className: "disp",
    style: {
      fontSize: 13,
      marginTop: 5,
      lineHeight: 1.05
    }
  }, ec.name), React.createElement("div", {
    className: "label",
    style: {
      fontSize: 7,
      color: 'var(--seal)'
    }
  }, "Foe Commander"))), React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 14,
      margin: '16px 0 6px'
    }
  }, React.createElement("div", {
    className: "disp",
    style: {
      fontSize: 52,
      color: 'var(--seal)',
      lineHeight: 1
    }
  }, M.player.final), React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }
  }, React.createElement(WaxSeal, {
    grade: grade,
    size: 42
  }), React.createElement("div", {
    className: "deco",
    style: {
      fontSize: 11,
      fontWeight: 900,
      color: 'var(--seal)',
      marginTop: 2
    }
  }, "VICTORY")), React.createElement("div", {
    className: "disp",
    style: {
      fontSize: 52,
      color: 'var(--ink-soft)',
      lineHeight: 1
    }
  }, M.foe.final)), React.createElement("div", {
    style: {
      background: 'linear-gradient(180deg,#2a2017,#3a2c1c)',
      borderRadius: 3,
      padding: '8px 10px',
      marginTop: 10,
      textAlign: 'center'
    }
  }, React.createElement("span", {
    style: {
      fontFamily: 'var(--serif)',
      fontStyle: 'italic',
      fontSize: 11.5,
      color: '#e7d3a8'
    }
  }, "\u201CHow did Genghis Khan lose to a wall of pikes and proverbs?\u201D")), React.createElement("div", {
    style: {
      textAlign: 'center',
      marginTop: 10
    }
  }, React.createElement("span", {
    className: "caps",
    style: {
      fontSize: 7.5,
      color: 'var(--ink-faint)'
    }
  }, "waroages.io \xB7 can you conquer history?"))));
}
function CardBulletin() {
  const win = M.player.final >= M.foe.final;
  const grade = W2.gradeFor(M.player.final);
  return React.createElement("div", {
    style: {
      background: '#efe7d0',
      border: '1px solid #b8a67e',
      borderRadius: 2,
      padding: '14px 16px',
      position: 'relative',
      boxShadow: '0 8px 24px rgba(60,40,16,0.3)'
    }
  }, React.createElement("div", {
    style: {
      textAlign: 'center',
      borderBottom: '3px double #2a2017',
      paddingBottom: 7
    }
  }, React.createElement("div", {
    className: "deco",
    style: {
      fontSize: 26,
      fontWeight: 900,
      letterSpacing: '0.02em',
      color: 'var(--ink)'
    }
  }, "The War Chronicle"), React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      fontFamily: 'var(--display)',
      fontSize: 7.5,
      letterSpacing: '0.12em',
      color: 'var(--ink-soft)',
      marginTop: 4,
      textTransform: 'uppercase'
    }
  }, React.createElement("span", null, "Vol. MMXXV"), React.createElement("span", null, M.bg.name, " Front"), React.createElement("span", null, "No. 41"))), React.createElement("div", {
    style: {
      textAlign: 'center',
      margin: '12px 0 4px'
    }
  }, React.createElement("div", {
    className: "disp",
    style: {
      fontSize: 23,
      lineHeight: 1.02,
      color: 'var(--ink)'
    }
  }, "Steppe Horde Routed", React.createElement("br", null), "at the Jungle's Edge"), React.createElement("div", {
    style: {
      fontFamily: 'var(--serif)',
      fontStyle: 'italic',
      fontSize: 12,
      color: 'var(--ink-soft)',
      marginTop: 6
    }
  }, "Qin Shi Huang's legion holds the line as Confucian order steadies the ranks \u2014 final tally ", React.createElement("b", null, "91 to 85"), ".")), React.createElement("div", {
    className: "hr-rule",
    style: {
      background: '#2a2017',
      margin: '8px 0 10px'
    }
  }), React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1px 1fr',
      gap: 10
    }
  }, React.createElement(BulletinCol, {
    title: "The Victors",
    names: rosterLine(M.player.squad),
    accent: "var(--c-EASIA)"
  }), React.createElement("div", {
    style: {
      background: '#c2ad81'
    }
  }), React.createElement(BulletinCol, {
    title: "The Vanquished",
    names: rosterLine(M.foe.squad),
    accent: "var(--seal)",
    italic: true
  })), React.createElement("div", {
    style: {
      border: '2px solid #2a2017',
      marginTop: 11,
      padding: '7px 10px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, React.createElement("span", {
    className: "caps",
    style: {
      fontSize: 9
    }
  }, "Final Tally"), React.createElement("span", {
    className: "disp",
    style: {
      fontSize: 20,
      whiteSpace: 'nowrap'
    }
  }, M.player.final, " ", React.createElement("span", {
    style: {
      color: 'var(--ink-faint)'
    }
  }, "\u2014"), " ", M.foe.final)), React.createElement("div", {
    style: {
      textAlign: 'center',
      marginTop: 9
    }
  }, React.createElement("span", {
    className: "caps",
    style: {
      fontSize: 7.5,
      color: 'var(--ink-faint)'
    }
  }, "waroages.io \xB7 printed by order of the council")), React.createElement("div", {
    style: {
      position: 'absolute',
      top: 64,
      right: 10,
      transform: 'rotate(8deg)'
    }
  }, React.createElement(WaxSeal, {
    grade: win ? grade : {
      ...grade,
      color: '#8a795c'
    },
    size: 44
  })));
}
function BulletinCol({
  title,
  names,
  accent,
  italic
}) {
  return React.createElement("div", null, React.createElement("div", {
    className: "label",
    style: {
      fontSize: 7.5,
      color: accent,
      marginBottom: 5,
      borderBottom: '1px solid var(--line)',
      paddingBottom: 3
    }
  }, title), React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 3
    }
  }, names.map(n => React.createElement("span", {
    key: n,
    style: {
      fontFamily: 'var(--serif)',
      fontSize: 10.5,
      color: 'var(--ink)',
      fontStyle: italic ? 'italic' : 'normal',
      lineHeight: 1.1
    }
  }, n))));
}
function VariationsApp() {
  return React.createElement(DesignCanvas, null, React.createElement(DCSection, {
    id: "cards",
    title: "Result Card \u2014 Directions",
    subtitle: "All in the illuminated war-atlas system. The shareable card is the virality hook \u2014 pick a direction (or mix)."
  }, React.createElement(DCArtboard, {
    id: "codex",
    label: "A \xB7 Illuminated Codex (in-app)",
    width: 400,
    height: 520
  }, React.createElement("div", {
    style: {
      padding: 18,
      background: '#e6dabf',
      height: '100%',
      display: 'flex',
      alignItems: 'center'
    }
  }, React.createElement("div", {
    style: {
      width: '100%'
    }
  }, React.createElement(CardCodex, null)))), React.createElement(DCArtboard, {
    id: "versus",
    label: "B \xB7 Versus Banner (social-first)",
    width: 400,
    height: 520
  }, React.createElement("div", {
    style: {
      padding: 18,
      background: '#e6dabf',
      height: '100%',
      display: 'flex',
      alignItems: 'center'
    }
  }, React.createElement("div", {
    style: {
      width: '100%'
    }
  }, React.createElement(CardVersus, null)))), React.createElement(DCArtboard, {
    id: "bulletin",
    label: "C \xB7 War Bulletin (debate bait)",
    width: 400,
    height: 520
  }, React.createElement("div", {
    style: {
      padding: 18,
      background: '#e6dabf',
      height: '100%',
      display: 'flex',
      alignItems: 'center'
    }
  }, React.createElement("div", {
    style: {
      width: '100%'
    }
  }, React.createElement(CardBulletin, null))))));
}
ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(VariationsApp, null));
