const WOAb = window.WOA;
const FORMATION = {
  ideology: {
    top: '15%',
    left: '23%'
  },
  commander: {
    top: '11%',
    left: '52%'
  },
  strategist: {
    top: '19%',
    left: '79%'
  },
  general: {
    top: '49%',
    left: '40%'
  },
  allies: {
    top: '47%',
    left: '82%'
  },
  troops: {
    top: '79%',
    left: '52%'
  }
};
function PositionMarker({
  pos,
  fig,
  active,
  justPlaced,
  onClick
}) {
  const f = FORMATION[pos.key];
  return React.createElement("button", {
    onClick: onClick,
    style: {
      position: 'absolute',
      top: f.top,
      left: f.left,
      transform: 'translate(-50%,-50%)',
      background: 'none',
      border: 'none',
      padding: 0,
      cursor: onClick ? 'pointer' : 'default',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 3,
      zIndex: active ? 6 : 4
    }
  }, React.createElement("div", {
    style: {
      borderRadius: 8,
      padding: 3,
      animation: active ? 'woaPulseGold 1.4s ease-in-out infinite' : justPlaced ? 'woaPop 0.5s ease both' : 'none',
      boxShadow: active ? '0 0 0 2px var(--gold-bright)' : 'none',
      borderRadius: 10
    }
  }, React.createElement(Crest, {
    fig: fig,
    dashed: !fig,
    placeholderAbbr: pos.abbr,
    size: fig ? 46 : 40
  })), React.createElement("span", {
    style: {
      fontFamily: 'var(--display)',
      fontSize: 8,
      fontWeight: 700,
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
      color: fig ? 'var(--ink)' : 'var(--ink-faint)',
      background: 'rgba(243,236,217,0.85)',
      padding: '1px 5px',
      borderRadius: 2,
      whiteSpace: 'nowrap',
      maxWidth: fig ? 88 : 'none',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      border: '1px solid rgba(194,173,129,0.6)'
    }
  }, fig ? fig.name.split(' ').slice(-1)[0] : pos.name));
}
function FormationBoard({
  squad,
  activePos,
  justPlaced,
  battleground,
  onSlotClick,
  height = 320
}) {
  return React.createElement("div", {
    className: "panel",
    style: {
      padding: 6,
      position: 'relative'
    }
  }, React.createElement("div", {
    style: {
      position: 'relative',
      height,
      borderRadius: 2,
      overflow: 'hidden',
      background: 'radial-gradient(120% 100% at 50% 0%, #ddcfac, #cbb98a 80%)',
      border: '1px solid var(--panel-edge)'
    }
  }, React.createElement("svg", {
    width: "100%",
    height: "100%",
    viewBox: "0 0 300 320",
    preserveAspectRatio: "none",
    style: {
      position: 'absolute',
      inset: 0
    }
  }, React.createElement("g", {
    stroke: "rgba(120,90,46,0.28)",
    fill: "none",
    strokeWidth: "0.8"
  }, [40, 80, 120, 160].map(r => React.createElement("ellipse", {
    key: r,
    cx: "150",
    cy: "60",
    rx: r * 1.3,
    ry: r
  })), React.createElement("path", {
    d: "M-10,210 C70,180 110,250 170,225 C230,200 270,260 320,235",
    strokeWidth: "1.4",
    stroke: "rgba(70,110,140,0.4)"
  }), React.createElement("path", {
    d: "M-10,216 C70,186 110,256 170,231 C230,206 270,266 320,241",
    strokeWidth: "0.7",
    stroke: "rgba(70,110,140,0.25)"
  })), React.createElement("g", {
    stroke: "rgba(120,90,46,0.16)",
    strokeWidth: "0.6"
  }, Array.from({
    length: 14
  }).map((_, i) => React.createElement("line", {
    key: i,
    x1: i * 24,
    y1: "280",
    x2: i * 24 + 14,
    y2: "320"
  })))), React.createElement("svg", {
    width: "46",
    height: "46",
    viewBox: "0 0 40 40",
    style: {
      position: 'absolute',
      right: 8,
      bottom: 8,
      opacity: 0.5
    }
  }, React.createElement("circle", {
    cx: "20",
    cy: "20",
    r: "15",
    fill: "none",
    stroke: "var(--ink-soft)",
    strokeWidth: "0.8"
  }), React.createElement("path", {
    d: "M20,4 L23,20 L20,36 L17,20 Z",
    fill: "var(--seal)",
    opacity: "0.7"
  }), React.createElement("path", {
    d: "M4,20 L20,17 L36,20 L20,23 Z",
    fill: "var(--ink-soft)",
    opacity: "0.5"
  }), React.createElement("text", {
    x: "20",
    y: "11",
    textAnchor: "middle",
    fontSize: "5",
    fontFamily: "Cinzel",
    fill: "var(--ink-soft)"
  }, "N")), battleground && React.createElement("div", {
    style: {
      position: 'absolute',
      top: 7,
      left: 7,
      background: 'linear-gradient(180deg,#2a2017,#3a2c1c)',
      color: '#e7d3a8',
      fontFamily: 'var(--display)',
      fontWeight: 700,
      fontSize: 9,
      letterSpacing: '0.14em',
      textTransform: 'uppercase',
      padding: '4px 11px',
      borderRadius: 2,
      whiteSpace: 'nowrap',
      border: '1px solid var(--gold)',
      boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
      zIndex: 7
    }
  }, battleground.name), WOAb.POSITIONS.map(p => React.createElement(PositionMarker, {
    key: p.key,
    pos: p,
    fig: squad[p.key],
    active: activePos === p.key,
    justPlaced: justPlaced === p.key,
    onClick: onSlotClick ? () => onSlotClick(p.key) : null
  }))));
}
function wedgePath(cx, cy, rIn, rOut, a0, a1) {
  const p = (r, a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  const [x0, y0] = p(rOut, a0),
    [x1, y1] = p(rOut, a1);
  const [x2, y2] = p(rIn, a1),
    [x3, y3] = p(rIn, a0);
  const large = a1 - a0 > Math.PI ? 1 : 0;
  return `M${x0},${y0} A${rOut},${rOut} 0 ${large} 1 ${x1},${y1} L${x2},${y2} A${rIn},${rIn} 0 ${large} 0 ${x3},${y3} Z`;
}
function CompassDial({
  size = 250,
  regionRot = 0,
  eraRot = 0,
  spinning,
  landedRegion,
  landedEra
}) {
  const regions = Object.values(WOAb.REGIONS);
  const eras = Object.values(WOAb.ERAS);
  const cx = 150,
    cy = 150;
  const seg = Math.PI * 2 / regions.length;
  const eseg = Math.PI * 2 / eras.length;
  return React.createElement("div", {
    style: {
      width: size,
      height: size,
      position: 'relative',
      margin: '0 auto'
    }
  }, React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 300 300",
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: 8,
      pointerEvents: 'none'
    }
  }, React.createElement("path", {
    d: "M150,2 L160,24 L150,18 L140,24 Z",
    fill: "var(--seal)",
    stroke: "#5e1d16",
    strokeWidth: "1"
  })), React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 300 300",
    style: {
      position: 'absolute',
      inset: 0,
      transform: `rotate(${regionRot}deg)`,
      transition: spinning ? 'transform 3.1s cubic-bezier(0.16,0.9,0.2,1)' : 'none',
      filter: 'drop-shadow(0 4px 10px rgba(60,40,16,0.3))'
    }
  }, regions.map((r, i) => {
    const a0 = i * seg - Math.PI / 2 - seg / 2;
    const a1 = a0 + seg;
    const mid = a0 + seg / 2;
    const isLanded = landedRegion === r.key && !spinning;
    return React.createElement("g", {
      key: r.key
    }, React.createElement("path", {
      d: wedgePath(cx, cy, 96, 146, a0, a1),
      fill: isLanded ? r.ink : hexA(r.ink, 0.82),
      stroke: "#f3ecd9",
      strokeWidth: "1.5"
    }), React.createElement("text", {
      x: cx + 121 * Math.cos(mid),
      y: cy + 121 * Math.sin(mid),
      textAnchor: "middle",
      dominantBaseline: "middle",
      fontFamily: "Cinzel",
      fontWeight: "700",
      fontSize: "20",
      fill: "#f5e7ca",
      transform: `rotate(${mid * 180 / Math.PI + 90}, ${cx + 121 * Math.cos(mid)}, ${cy + 121 * Math.sin(mid)})`
    }, r.mono));
  }), React.createElement("circle", {
    cx: cx,
    cy: cy,
    r: "146",
    fill: "none",
    stroke: "var(--gold)",
    strokeWidth: "2.5"
  }), React.createElement("circle", {
    cx: cx,
    cy: cy,
    r: "96",
    fill: "none",
    stroke: "var(--gold)",
    strokeWidth: "2"
  })), React.createElement("svg", {
    width: size * 0.62,
    height: size * 0.62,
    viewBox: "0 0 300 300",
    style: {
      position: 'absolute',
      top: '19%',
      left: '19%',
      transform: `rotate(${eraRot}deg)`,
      transition: spinning ? 'transform 3.4s cubic-bezier(0.16,0.9,0.2,1)' : 'none'
    }
  }, eras.map((e, i) => {
    const a0 = i * eseg - Math.PI / 2 - eseg / 2;
    const a1 = a0 + eseg;
    const mid = a0 + eseg / 2;
    const isLanded = landedEra === e.key && !spinning;
    return React.createElement("g", {
      key: e.key
    }, React.createElement("path", {
      d: wedgePath(cx, cy, 40, 146, a0, a1),
      fill: isLanded ? '#3a2c1c' : i % 2 ? '#d8c8a3' : '#cbb98a',
      stroke: "#a78f5f",
      strokeWidth: "1.2"
    }), React.createElement("text", {
      x: cx + 110 * Math.cos(mid),
      y: cy + 110 * Math.sin(mid),
      textAnchor: "middle",
      dominantBaseline: "middle",
      fontFamily: "Cinzel",
      fontWeight: "700",
      fontSize: "17",
      fill: isLanded ? '#e7d3a8' : '#5e4f3a',
      transform: `rotate(${mid * 180 / Math.PI + 90}, ${cx + 110 * Math.cos(mid)}, ${cy + 110 * Math.sin(mid)})`
    }, e.short.slice(0, 4)));
  }), React.createElement("circle", {
    cx: cx,
    cy: cy,
    r: "146",
    fill: "none",
    stroke: "var(--gold)",
    strokeWidth: "2"
  })), React.createElement("div", {
    style: {
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%,-50%)',
      width: size * 0.2,
      height: size * 0.2,
      borderRadius: '50%',
      background: 'radial-gradient(circle at 38% 32%, #d4af4f, #8a6c20)',
      border: '2px solid #6e5418',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 2px 8px rgba(0,0,0,0.35)',
      zIndex: 7
    }
  }, React.createElement("span", {
    style: {
      fontFamily: 'var(--display)',
      fontWeight: 900,
      fontSize: size * 0.08,
      color: '#3a2c10'
    }
  }, "\u2726")));
}
Object.assign(window, {
  FormationBoard,
  CompassDial,
  FORMATION
});
