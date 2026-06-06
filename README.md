# War of Ages HTML Prototype

This directory preserves the quick-render/static prototype imported from:

```text
/Users/daygot/Downloads/battle across time
```

It is a browser-loadable React/Babel prototype, not yet productionized. The naming inside these artifacts is mostly `War of Ages`; the repository/project currently uses `Battle Across Time` until the final name is decided.

## Preview

```bash
cd prototype/war-of-ages-html
python3 -m http.server 8765 --bind 127.0.0.1
```

Open one of:

- `http://127.0.0.1:8765/War%20of%20Ages%20-%20Desktop.html` — desktop campaign-table prototype
- `http://127.0.0.1:8765/War%20of%20Ages.html` — mobile/framed prototype
- `http://127.0.0.1:8765/Result%20Card%20Directions.html` — result-card direction canvas

## Artifact Inventory

Core app/prototype:

- `data.js` — regions, eras, roles, roster, synergies, battlegrounds, scoring, enemy generation
- `styles.css` — illuminated war-atlas theme and layout styles
- `components.jsx`, `board.jsx`, `screens-a.jsx`, `screens-b.jsx` — shared UI pieces and screens
- `app.jsx` — mobile/framed app shell
- `desktop-app.jsx` — desktop/campaign-table app shell
- `War of Ages.html` — mobile/framed prototype entrypoint
- `War of Ages - Desktop.html` — desktop entrypoint

Explorations/support:

- `Result Card Directions.html`, `variations.jsx`, `design-canvas.jsx` — result-card design directions
- `deck.jsx` — pitch-deck-style presentation artifacts
- `ios-frame.jsx` — phone frame wrapper
- `shots/desk-intro.png` — imported quick rendering screenshot

## Known Prototype Constraints

- Uses in-browser Babel and CDN React scripts; this is fine for a mockup but not production.
- HTML filenames contain spaces because they were preserved from the source artifact folder.
- Share/export buttons are visual placeholders in the mockup and need production implementation.
- The prototype should be treated as design/reference source until a V1 app scaffold decision is made.
