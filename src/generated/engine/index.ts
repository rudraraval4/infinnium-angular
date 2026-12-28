/* Made by tools/sync.mjs from the demo. Change the demo, then run: npm run sync */
// each file is fetched only by the pages that use it
export const engine: Record<string, () => Promise<{ default: (page: unknown) => void }>> = {
  'nav': () => import('./nav.js'),
  'extras': () => import('./extras.js'),
  'redaction': () => import('./redaction.js'),
  'aggregate': () => import('./aggregate.js'),
  'data': () => import('./data.js'),
  'demo': () => import('./demo.js'),
  'matter': () => import('./matter.js'),
  'scenes': () => import('./scenes.js'),
  'journey': () => import('./journey.js'),
  'app-screens': () => import('./app-screens.js'),
  'worlds': () => import('./worlds.js'),
  'site': () => import('./site.js'),
  'modes': () => import('./modes.js'),
  'demo-breach': () => import('./demo-breach.js'),
  'person': () => import('./person.js'),
  'breach': () => import('./breach.js'),
  'demo-obscure': () => import('./demo-obscure.js'),
  'flow': () => import('./flow.js'),
};
