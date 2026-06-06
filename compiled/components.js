const WOA = window.WOA;
const {
  useState,
  useEffect,
  useRef
} = React;
function Crest({
  fig,
  size = 54,
  dashed = false,
  placeholderAbbr,
  ink,
  dim = false
}) {
  const color = ink || (fig ? fig.regionInk : '#9c8a66');
  const mono = fig ? fig.init : placeholderAbbr || '';
  const w = size,
    h = size * 1.16;
  const gid = 'cg' + (fig ? fig.id.replace(/[^a-z]/gi, '') : placeholderAbbr || 'x') + Math.round(size);
  return React.createElement("svg", {
    width: w,
    height: h,
    viewBox: "0 0 100 116",
    style: {
      display: 'block',
      filter: dim ? 'grayscale(0.5) opacity(0.6)' : 'drop-shadow(0 2px 3px rgba(60,40,16,0.3))'
    }
  }, React.createElement("defs", null, React.createElement("linearGradient", {
    id: gid,
    x1: "0",
    y1: "0",
    x2: "0",
    y2: "1"
  }, React.createElement("stop", {
    offset: "0",
    stopColor: shade(color, 0.22)
  }), React.createElement("stop", {
    offset: "1",
    stopColor: shade(color, -0.18)
  }))), React.createElement("path", {
    d: "M8,6 H92 V58 C92,90 62,106 50,112 C38,106 8,90 8,58 Z",
    fill: dashed ? 'rgba(120,96,54,0.10)' : `url(#${gid})`,
    stroke: dashed ? 'rgba(120,96,54,0.5)' : 'var(--gold)',
    strokeWidth: dashed ? 2 : 2.5,
    strokeDasharray: dashed ? '5 4' : 'none'
  }), !dashed && React.createElement("path", {
    d: "M16,14 H84 V56 C84,82 60,96 50,101 C40,96 16,82 16,56 Z",
    fill: "none",
    stroke: "rgba(255,245,225,0.26)",
    strokeWidth: "1.2"
  }), React.createElement("text", {
    x: "50",
    y: "62",
    textAnchor: "middle",
    dominantBaseline: "middle",
    fontFamily: "Cinzel, serif",
    fontWeight: "800",
    fontSize: mono.length > 2 ? 30 : 38,
    fill: dashed ? 'rgba(120,96,54,0.7)' : '#f4e6c9',
    style: {
      letterSpacing: '0.02em'
    }
  }, mono));
}
function shade(hex, amt) {
  const h = hex.replace('#', '');
  let r = parseInt(h.slice(0, 2), 16),
    g = parseInt(h.slice(2, 4), 16),
    b = parseInt(h.slice(4, 6), 16);
  const f = amt < 0 ? 0 : 255,
    p = Math.abs(amt);
  r = Math.round((f - r) * p + r);
  g = Math.round((f - g) * p + g);
  b = Math.round((f - b) * p + b);
  return `rgb(${r},${g},${b})`;
}
function Tag({
  children,
  ink
}) {
  return React.createElement("span", {
    style: {
      fontFamily: 'var(--display)',
      fontSize: 8.5,
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '0.12em',
      padding: '2px 6px',
      borderRadius: 2,
      color: ink || 'var(--ink-soft)',
      border: `1px solid ${ink ? hexA(ink, 0.45) : 'var(--line)'}`,
      background: ink ? hexA(ink, 0.08) : 'rgba(120,96,54,0.06)',
      whiteSpace: 'nowrap'
    }
  }, children);
}
function hexA(hex, a) {
  const h = hex.replace('#', '');
  return `rgba(${parseInt(h.slice(0, 2), 16)},${parseInt(h.slice(2, 4), 16)},${parseInt(h.slice(4, 6), 16)},${a})`;
}
function StatRow({
  fig,
  compact = false
}) {
  return React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(5,1fr)',
      gap: compact ? 2 : 6
    }
  }, WOA.STAT_KEYS.map(k => React.createElement("div", {
    key: k,
    style: {
      textAlign: 'center'
    }
  }, React.createElement("div", {
    style: {
      fontFamily: 'var(--display)',
      fontWeight: 800,
      fontSize: compact ? 14 : 17,
      color: 'var(--ink)',
      lineHeight: 1
    }
  }, fig.stats[k]), React.createElement("div", {
    style: {
      fontFamily: 'var(--display)',
      fontSize: 7.5,
      letterSpacing: '0.12em',
      color: 'var(--ink-faint)',
      marginTop: 2
    }
  }, k))));
}
function FigureCard({
  fig,
  positionName,
  style,
  animate
}) {
  if (!fig) return null;
  return React.createElement("div", {
    className: "panel",
    style: {
      padding: '12px 13px 11px',
      animation: animate ? 'woaPop 0.5s ease both' : 'none',
      ...style
    }
  }, React.createElement("div", {
    className: "frame-rule"
  }), React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'flex-start',
      position: 'relative'
    }
  }, React.createElement(Crest, {
    fig: fig,
    size: 50
  }), React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, positionName && React.createElement("div", {
    className: "label",
    style: {
      color: fig.regionInk,
      marginBottom: 1
    }
  }, positionName), React.createElement("div", {
    className: "disp",
    style: {
      fontSize: 18,
      marginBottom: 2,
      color: 'var(--ink)'
    }
  }, fig.name), React.createElement("div", {
    style: {
      fontFamily: 'var(--serif)',
      fontSize: 12.5,
      color: 'var(--ink-soft)',
      fontStyle: 'italic'
    }
  }, fig.regionName, " \xB7 ", fig.eraName, " \xB7 ", React.createElement("span", {
    style: {
      color: fig.regionInk,
      fontStyle: 'normal',
      fontWeight: 600
    }
  }, fig.tier)), React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 4,
      marginTop: 7
    }
  }, fig.tags.map(t => React.createElement(Tag, {
    key: t,
    ink: fig.regionInk
  }, t))))), React.createElement("div", {
    className: "hr-rule",
    style: {
      margin: '10px 0 9px'
    }
  }), React.createElement(StatRow, {
    fig: fig
  }));
}
function FigureRow({
  fig,
  positionAbbr,
  hidden,
  animate,
  delay = 0
}) {
  if (hidden || !fig) {
    return React.createElement("div", {
      className: "panel",
      style: {
        padding: '11px 13px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        opacity: 0.85
      }
    }, React.createElement(Crest, {
      dashed: true,
      placeholderAbbr: positionAbbr,
      size: 40
    }), React.createElement("div", {
      style: {
        flex: 1
      }
    }, React.createElement("div", {
      className: "disp",
      style: {
        fontSize: 15,
        color: 'var(--ink-faint)',
        letterSpacing: '0.1em'
      }
    }, "UNKNOWN"), React.createElement("div", {
      style: {
        fontFamily: 'var(--serif)',
        fontStyle: 'italic',
        fontSize: 11.5,
        color: 'var(--ink-faint)'
      }
    }, "Concealed by fog of war")), React.createElement("div", {
      className: "disp",
      style: {
        fontSize: 22,
        color: 'var(--ink-faint)'
      }
    }, "???"));
  }
  return React.createElement("div", {
    className: "panel",
    style: {
      padding: '9px 12px',
      display: 'flex',
      alignItems: 'center',
      gap: 11,
      borderLeft: `4px solid ${fig.regionInk}`,
      animation: animate ? `woaFadeUp 0.45s ease both` : 'none',
      animationDelay: `${delay}ms`
    }
  }, React.createElement(Crest, {
    fig: fig,
    size: 38
  }), React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, React.createElement("div", {
    className: "disp",
    style: {
      fontSize: 15.5,
      color: 'var(--ink)',
      lineHeight: 1.1
    }
  }, fig.name), React.createElement("div", {
    style: {
      fontFamily: 'var(--serif)',
      fontStyle: 'italic',
      fontSize: 11.5,
      color: 'var(--ink-soft)'
    }
  }, fig.regionName, " \xB7 ", fig.eraName)), React.createElement("div", {
    style: {
      width: 132,
      flexShrink: 0
    }
  }, React.createElement(StatRow, {
    fig: fig,
    compact: true
  })));
}
function WaxSeal({
  grade,
  size = 86,
  animate
}) {
  const s = size;
  return React.createElement("div", {
    style: {
      width: s,
      height: s,
      position: 'relative',
      animation: animate ? 'woaSealIn 0.7s cubic-bezier(.2,1.2,.3,1) both' : 'none'
    }
  }, React.createElement("svg", {
    width: s,
    height: s,
    viewBox: "0 0 100 100"
  }, React.createElement("defs", null, React.createElement("radialGradient", {
    id: 'wax' + grade.letter,
    cx: "40%",
    cy: "35%",
    r: "75%"
  }, React.createElement("stop", {
    offset: "0",
    stopColor: shade(grade.color, 0.28)
  }), React.createElement("stop", {
    offset: "0.7",
    stopColor: grade.color
  }), React.createElement("stop", {
    offset: "1",
    stopColor: shade(grade.color, -0.3)
  }))), React.createElement("path", {
    d: scallop(50, 50, 42, 38, 12),
    fill: 'url(#wax' + grade.letter + ')',
    stroke: shade(grade.color, -0.35),
    strokeWidth: "1.5"
  }), React.createElement("circle", {
    cx: "50",
    cy: "50",
    r: "32",
    fill: "none",
    stroke: shade(grade.color, 0.35),
    strokeWidth: "1",
    strokeDasharray: "2 3",
    opacity: "0.7"
  })), React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, React.createElement("div", {
    style: {
      fontFamily: 'var(--deco)',
      fontWeight: 900,
      fontSize: s * 0.42,
      color: '#f6e8cd',
      lineHeight: 0.9,
      textShadow: '0 1px 2px rgba(0,0,0,0.4)'
    }
  }, grade.letter)));
}
function scallop(cx, cy, rOuter, rInner, points) {
  let d = '';
  const total = points * 2;
  for (let i = 0; i < total; i++) {
    const r = i % 2 === 0 ? rOuter : rInner;
    const a = Math.PI * 2 * i / total - Math.PI / 2;
    const x = cx + Math.cos(a) * r,
      y = cy + Math.sin(a) * r;
    d += (i === 0 ? 'M' : 'L') + x.toFixed(1) + ',' + y.toFixed(1) + ' ';
  }
  return d + 'Z';
}
function Banner({
  children,
  sub
}) {
  return React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: 14
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      justifyContent: 'center'
    }
  }, React.createElement("span", {
    style: {
      flex: 1,
      maxWidth: 50,
      height: 1,
      background: 'linear-gradient(90deg,transparent,var(--line))'
    }
  }), React.createElement("span", {
    style: {
      fontFamily: 'var(--display)',
      fontSize: 9,
      letterSpacing: '0.34em',
      color: 'var(--gold)',
      fontWeight: 700
    }
  }, "\u2726"), React.createElement("span", {
    style: {
      flex: 1,
      maxWidth: 50,
      height: 1,
      background: 'linear-gradient(90deg,var(--line),transparent)'
    }
  })), React.createElement("div", {
    className: "disp",
    style: {
      fontSize: 24,
      margin: '6px 0 2px'
    }
  }, children), sub && React.createElement("div", {
    style: {
      fontFamily: 'var(--serif)',
      fontStyle: 'italic',
      fontSize: 13,
      color: 'var(--ink-soft)'
    }
  }, sub));
}
Object.assign(window, {
  Crest,
  Tag,
  StatRow,
  FigureCard,
  FigureRow,
  WaxSeal,
  Banner,
  shade,
  hexA
});
