const {
  useState: useS,
  useEffect: useE
} = React;
const WOA_ = window.WOA;
function todaySeed() {
  const d = new Date();
  return d.getFullYear() * 1000 + Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 86400000);
}
function buildSide(squad, battleground, seed) {
  const r = WOA_.scoreSquad(squad, battleground, seed);
  return {
    squad,
    base: Math.round(r.base),
    syn: r.syn,
    synTotal: r.synTotal,
    bg: r.bg,
    final: Math.round(r.final)
  };
}
function App() {
  const [seed, setSeed] = useS(todaySeed());
  const [screen, setScreen] = useS('intro');
  const [squad, setSquad] = useS({});
  const [scored, setScored] = useS(null);
  const battleground = WOA_.BATTLEGROUNDS[seed % WOA_.BATTLEGROUNDS.length];
  const [enemy, setEnemy] = useS(() => WOA_.generateEnemy(seed, []));
  const enemyNames = WOA_.squadList(enemy).map(f => f.name);
  function reset(newWar) {
    const s = newWar ? Math.floor(Math.random() * 1e6) : seed;
    if (newWar) {
      setSeed(s);
      setEnemy(WOA_.generateEnemy(s, []));
    }
    setSquad({});
    setScored(null);
    setScreen(newWar ? 'intro' : 'intro');
  }
  function enterBattle() {
    const player = buildSide(squad, battleground, seed + 7);
    const foe = buildSide(enemy, battleground, seed + 13);
    setScored({
      player,
      foe
    });
    setScreen('battle');
  }
  return React.createElement("div", {
    style: {
      height: '100%'
    },
    className: "woa-root"
  }, screen === 'intro' && React.createElement(IntroScreen, {
    battleground: battleground,
    enemy: enemy,
    onBegin: () => setScreen('spin')
  }), screen === 'spin' && React.createElement(SpinScreen, {
    squad: squad,
    setSquad: setSquad,
    battleground: battleground,
    exclude: enemyNames,
    onComplete: () => setScreen('council')
  }), screen === 'council' && React.createElement(CouncilScreen, {
    squad: squad,
    battleground: battleground,
    onMarch: enterBattle
  }), screen === 'battle' && scored && React.createElement(BattleScreen, {
    player: scored.player,
    enemy: scored.foe,
    battleground: battleground,
    onResolve: () => setScreen('result')
  }), screen === 'result' && scored && React.createElement(ResultScreen, {
    player: scored.player,
    enemy: scored.foe,
    battleground: battleground,
    onReplay: () => reset(true),
    onShare: () => setScreen('result')
  }));
}
function Stage() {
  const [scale, setScale] = useS(1);
  useE(() => {
    const fit = () => {
      const pad = window.innerWidth < 520 ? 0 : 36;
      const s = Math.min(1, (window.innerHeight - pad) / 874, (window.innerWidth - pad) / 402);
      setScale(s);
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);
  return React.createElement("div", {
    style: {
      minHeight: '100vh',
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'radial-gradient(120% 100% at 50% 0%, #3a3128, #211a12 70%, #161009)',
      padding: window.innerWidth < 520 ? 0 : 18,
      overflow: 'hidden'
    }
  }, React.createElement("div", {
    style: {
      transform: `scale(${scale})`,
      transformOrigin: 'center center'
    }
  }, React.createElement(IOSDevice, {
    width: 402,
    height: 874
  }, React.createElement(App, null))));
}
ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(Stage, null));
