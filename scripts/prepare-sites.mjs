import { cp, mkdir, readdir, rename, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = join(root, 'dist');
const client = join(dist, 'client');
const server = join(dist, 'server');
const metadata = join(dist, '.openai');

await mkdir(client, { recursive: true });

for (const entry of await readdir(dist, { withFileTypes: true })) {
  if (entry.name === 'client' || entry.name === 'server' || entry.name === '.openai') continue;
  await rename(join(dist, entry.name), join(client, entry.name));
}

await mkdir(server, { recursive: true });
await writeFile(
  join(server, 'index.js'),
  `export default {\n  fetch(request, env) {\n    return env.ASSETS.fetch(request);\n  },\n};\n`,
);

await mkdir(metadata, { recursive: true });
await cp(join(root, '.openai', 'hosting.json'), join(metadata, 'hosting.json'));
