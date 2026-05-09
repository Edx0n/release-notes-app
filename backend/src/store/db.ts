import { ReleaseEntry } from '../types/release.js';
export const store: Map<string, ReleaseEntry> = new Map([
  ['1', { id: '1', version: '1.0.0', type: 'Feature', title: 'Initial release', content: 'Base system', date: '2023-01-01' }],
  ['2', { id: '2', version: '1.0.1', type: 'Fix', title: 'Fixed login', content: 'Patched auth bug', date: '2023-02-01' }]
]);