import { lstat, mkdir, readFile, readdir, realpath, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { dirname, extname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { layout } from '../src/templates/layout.mjs';
import { notFound, pages } from '../src/templates/pages.mjs';

const root = await realpath(fileURLToPath(new URL('../', import.meta.url)));
const output = join(root, 'dist');
const publicDir = join(root, 'public');
const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.glb': 'model/gltf-binary',
  '.js': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.txt': 'text/plain; charset=utf-8',
  '.wasm': 'application/wasm',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
};

async function build() {
  const entries = pages.map((page) => {
    const file = join(page.pathname.slice(1), 'index.html');
    return { file, pathname: page.pathname, body: Buffer.from(layout(page)) };
  });
  const missing = { file: '404.html', body: Buffer.from(layout(notFound)) };
  const assets = await readdir(publicDir, { recursive: true, withFileTypes: true });

  for (const asset of assets.filter((entry) => entry.isFile())) {
    const source = join(asset.parentPath, asset.name);
    const file = relative(publicDir, source);
    const pathname = '/' + file.split(sep).join('/');
    entries.push({ file, pathname, body: await readFile(source) });
  }

  const existing = await lstat(output).catch((error) => {
    if (error.code !== 'ENOENT') throw error;
    return null;
  });
  if (existing && (!existing.isDirectory() || await realpath(output) !== output)) {
    throw new Error('dist must be a directory inside the project.');
  }
  await rm(output, { recursive: true, force: true });
  await mkdir(output);

  for (const entry of [...entries, missing]) {
    const target = join(output, entry.file);
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, entry.body);
  }

  console.log(`Built ${pages.length} pages and 404.html in dist/.`);
  return { entries, missing };
}

function requestPath(url) {
  try {
    return decodeURIComponent(url.split('?', 1)[0]);
  } catch {
    return '';
  }
}

function start({ entries, missing }) {
  const port = Number(process.env.DETAILING_PORT ?? 3000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('DETAILING_PORT must be an integer from 1 to 65535.');
  }

  const routes = new Map(entries.map((entry) => [entry.pathname, entry]));
  for (const page of pages) {
    if (page.pathname !== '/') routes.set(page.pathname + '/', routes.get(page.pathname));
  }

  const server = createServer((request, response) => {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      response.writeHead(405, { Allow: 'GET, HEAD' }).end();
      return;
    }

    const entry = routes.get(requestPath(request.url));
    const { file, body } = entry ?? missing;
    response.writeHead(entry ? 200 : 404, {
      'Content-Type': mimeTypes[extname(file)] ?? 'application/octet-stream',
      'Content-Length': body.length,
      'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff',
    });
    response.end(request.method === 'HEAD' ? undefined : body);
  });

  server.on('error', (error) => {
    console.error(`Could not start the site on 127.0.0.1:${port}: ${error.message}`);
    process.exitCode = 1;
  });

  server.listen(port, '127.0.0.1', () => {
    console.log(`Detailing Car Studio is running at http://127.0.0.1:${server.address().port}/`);
  });
}

try {
  const site = await build();
  if (process.argv[2] === 'start') start(site);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
