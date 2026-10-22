'use strict';

const fs = require('fs');
const http = require('http');
const https = require('https');
const path = require('path');
const { spawnSync } = require('child_process');
const { pathToFileURL } = require('url');

const clientRoot = path.resolve(__dirname, '..');
const contentRoot = path.join(clientRoot, 'src', 'content');
const projectsRoot = path.join(contentRoot, 'projects');

function walk(dir, acc = []) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) {
      walk(full, acc);
    } else if (name.endsWith('.json')) {
      acc.push(full);
    }
  }
  return acc;
}

function routes(parseProject, parseSection) {
  const sections = JSON.parse(fs.readFileSync(path.join(contentRoot, 'sections.json'), 'utf8'))
    .map((section, index) => parseSection(section, index));
  const projects = walk(projectsRoot).map((file) => {
    const rel = path.relative(projectsRoot, file).split(path.sep).join('/');
    return parseProject(JSON.parse(fs.readFileSync(file, 'utf8')), rel);
  });
  const pages = ['/', '/main-projects', '/counter', '/fetch-data'];
  for (const section of sections) {
    if (section.path) {
      pages.push(section.path);
    }
  }
  for (const project of projects) {
    pages.push(project.path);
  }
  pages.push('/contact');
  return pages;
}

function request(url, timeoutMs) {
  return new Promise((resolve) => {
    const lib = url.startsWith('https') ? https : http;
    const req = lib.request(url, {
      method: 'GET',
      timeout: timeoutMs,
      rejectUnauthorized: false,
      headers: { Accept: 'application/json,image/*,*/*' },
    }, (res) => {
      const chunks = [];
      res.on('data', (chunk) => chunks.push(chunk));
      res.on('end', () => {
        resolve({
          status: res.statusCode,
          type: res.headers['content-type'] || '',
          body: Buffer.concat(chunks).toString('utf8').slice(0, 200),
        });
      });
    });
    req.on('error', (error) => resolve({ status: `error ${error.message}` }));
    req.on('timeout', () => {
      req.destroy();
      resolve({ status: 'timeout' });
    });
    req.end();
  });
}

function startBuildServer(buildDir) {
  const server = http.createServer((req, res) => {
    const urlPath = decodeURIComponent(req.url.split('?')[0]);
    const filePath = path.join(buildDir, path.normalize(urlPath));
    const inside = filePath.startsWith(buildDir);
    const fileHit = inside && fs.existsSync(filePath) && fs.statSync(filePath).isFile();
    const target = fileHit
      ? filePath
      : (path.extname(urlPath) ? null : path.join(buildDir, 'index.html'));
    if (!target) {
      res.writeHead(404);
      res.end();
      return;
    }
    fs.readFile(target, (error, body) => {
      if (error) {
        res.writeHead(404);
        res.end();
        return;
      }
      res.writeHead(200);
      res.end(body);
    });
  });
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({ server, base: `http://127.0.0.1:${port}` });
    });
  });
}

async function main() {
  const parserUrl = pathToFileURL(path.join(clientRoot, 'src', 'content', 'parseProject.mjs')).href;
  const { parseProject, parseSection } = await import(parserUrl);
  const pageRoutes = routes(parseProject, parseSection);
  const puppeteer = require('puppeteer-core');
  const chrome = process.env.CHROME_PATH || '/usr/local/bin/google-chrome';
  let server;
  let base = process.env.BASE_URL;
  if (!base) {
    const buildDir = path.join(clientRoot, 'build');
    if (!fs.existsSync(path.join(buildDir, 'index.html'))) {
      throw new Error('Set BASE_URL or build the client first. The build directory has no index.html.');
    }
    const started = await startBuildServer(buildDir);
    server = started.server;
    base = started.base;
  }

  const browser = await puppeteer.launch({
    executablePath: chrome,
    headless: 'new',
    args: ['--no-sandbox', '--ignore-certificate-errors', '--disable-dev-shm-usage'],
  });
  const page = await browser.newPage();
  const outDir = fs.mkdtempSync(path.join(require('os').tmpdir(), 'sitecheck-'));
  const failures = [];
  const assetUrls = new Set();

  for (const route of pageRoutes) {
    await page.goto(base + route, { waitUntil: 'domcontentloaded', timeout: 20000 });
    await new Promise((resolve) => setTimeout(resolve, 300));
    const html = await page.content();
    const file = path.join(outDir, `${route.replace(/[^A-Za-z0-9]+/g, '_')}.html`);
    fs.writeFileSync(file, html);
    const mainText = await page.evaluate(() => {
      const main = document.querySelector('main');
      return main ? main.innerText.trim() : '';
    });
    if (mainText === '') {
      const hint = route === '/contact'
        ? ' Home.js points Get in Touch at /contact, and no route has that path.'
        : '';
      failures.push(`${route} renders an empty main.${hint}`);
    }
    const found = await page.evaluate(() => Array.from(document.querySelectorAll('a[href], img[src]')).map((el) => el.href || el.src));
    for (const url of found) {
      if (url.startsWith('http')) {
        assetUrls.add(url);
      }
    }
  }

  await browser.close();

  for (const url of assetUrls) {
    const isAsset = /\.(png|jpe?g|gif|svg|ico|css|js)(\?|$)/i.test(url);
    const isExternal = !url.startsWith(base);
    if (!isAsset && !isExternal) {
      continue;
    }
    const result = await request(url, 8000);
    if (result.status !== 200) {
      failures.push(`${url} responded ${result.status}.`);
    }
  }

  const weather = await request(`${base}/weatherforecast`, 4000);
  const weatherIsJson = weather.status === 200 && weather.type.includes('json');
  if (!weatherIsJson) {
    failures.push(`/weatherforecast responded ${weather.status} ${weather.type}. FetchData.js requests it for Smart Home and /fetch-data.`);
  }

  if (server) {
    server.close();
  }

  const vnuPkg = require.resolve('vnu-jar/package.json');
  const vnuJar = path.join(path.dirname(vnuPkg), 'build', 'dist', 'vnu.jar');
  const vnu = spawnSync('java', ['-jar', vnuJar, '--format', 'json', '--exit-zero-always', outDir], {
    encoding: 'utf8',
  });
  const vnuRaw = vnu.stdout && vnu.stdout.trim().startsWith('{') ? vnu.stdout : vnu.stderr;
  const messages = JSON.parse(vnuRaw).messages || [];
  const errors = messages.filter((message) => message.type === 'error');
  if (errors.length > 0) {
    failures.push(`HTML validator reported ${errors.length} error(s).`);
    for (const error of errors.slice(0, 20)) {
      failures.push(error.message);
    }
  }

  if (failures.length > 0) {
    console.error(failures.join('\n'));
    process.exit(1);
  }
  console.log(`Rendered check passed for ${pageRoutes.length} routes.`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
