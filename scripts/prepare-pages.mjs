import { copyFile, mkdir, writeFile } from 'node:fs/promises';
import { topics } from '../src/app/topics.ts';

const output = new URL('../dist/sn8w-dev-academy/browser/', import.meta.url);
const index = new URL('index.html', output);
const routes = [
  'assessment',
  'reference/coding-game-checklist',
  'reference/angular-migration',
  'reference/typescript-generics',
  ...topics.flatMap(({ id }) => ['learn/' + id, 'learn/' + id + '/lab', 'learn/' + id + '/docs']),
];

for (const route of routes) {
  const directory = new URL(route + '/', output);
  await mkdir(directory, { recursive: true });
  await copyFile(index, new URL('index.html', directory));
}

// Publish prebuilt assets without Jekyll processing.
await writeFile(new URL('.nojekyll', output), '');
