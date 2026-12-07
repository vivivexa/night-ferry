// Night Ferry — shared constants: canvas geometry, palette, chain steps.
// Palette is deep indigo night, amber lantern light, and silver fog: a
// harbour at the last crossing, deliberately unlike a cottage interior.

export const VIEW = { width: 1280, height: 720, topBar: 58, bottomBar: 596 };

export const PALETTE = {
  nightDeep: '#141433',
  nightMid: '#1d1d4d',
  harbourWater: '#0d2b3d',
  ferryHull: '#2a1f3d',
  ferryCabin: '#3d2c55',
  ferryRoof: '#4a3566',
  lantern: '#ffb347',
  lanternPale: '#ffd75e',
  fogSilver: 'rgba(200,205,220,0.16)',
  dockWood: '#4a3520',
  dockShadow: '#33241a',
  oilskin: '#e8d98a',
  scarfRed: '#c23b2e',
  brass: '#c9a44a',
  gaugePaper: '#e8dcc0',
  doneGreen: '#7dff9a',
  ink: '#14141c',
};

// The five-step chain that makes the last crossing. Order matters: each
// step is justified by the story the previous step tells.
export const CHAIN_STEPS = [
  { id: 'bell', label: 'Ring bell' },
  { id: 'tide', label: 'Read tide' },
  { id: 'oil', label: 'Oil winch' },
  { id: 'winch', label: 'Lower gangway' },
  { id: 'gate', label: 'Open gate' },
];

export const HOTSPOT_STYLE = {
  idleStroke: 'rgba(255,215,94,0.55)',
  hoverStroke: '#ffd75e',
  doneStroke: 'rgba(125,255,154,0.8)',
  labelBack: 'rgba(0,0,0,0.82)',
};
