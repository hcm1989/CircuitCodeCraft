'use strict';

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { pathToFileURL } = require('url');

const clientRoot = path.resolve(__dirname, '..');
const repoRoot = execFileSync('git', ['rev-parse', '--show-toplevel'], {
  cwd: clientRoot,
  encoding: 'utf8',
}).trim();

let STOCK_ALT;
let parseProject;
let parseSection;
let assertCollection;

const contentRoot = path.join(clientRoot, 'src', 'content');
const projectsRoot = path.join(contentRoot, 'projects');
const publicRoot = path.join(clientRoot, 'public');

function walk(dir, predicate, acc = []) {
  if (!fs.existsSync(dir)) {
    return acc;
  }
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      if (name === 'node_modules' || name === 'build') {
        continue;
      }
      walk(full, predicate, acc);
    } else if (predicate(full)) {
      acc.push(full);
    }
  }
  return acc;
}

function loadProjects() {
  const sections = JSON.parse(fs.readFileSync(path.join(contentRoot, 'sections.json'), 'utf8'))
    .map((section, index) => parseSection(section, index));
  const projects = walk(projectsRoot, (file) => file.endsWith('.json')).map((file) => {
    const rel = path.relative(projectsRoot, file).split(path.sep).join('/');
    return parseProject(JSON.parse(fs.readFileSync(file, 'utf8')), rel);
  });
  assertCollection(projects, sections);
  return { projects, sections };
}

function sourceFiles() {
  return walk(
    path.join(clientRoot, 'src'),
    (file) => /\.(js|jsx|css)$/.test(file),
  );
}

function lintText(text, filename, options = {}) {
  const errors = [];
  const where = filename;
  if (text.includes('cumputer')) {
    errors.push(`${where}: rename cumputer to computer. The folder is src/content/projects/computer/.`);
  }
  if (!options.allowStockAlt && text.includes(STOCK_ALT)) {
    errors.push(`${where}: replace alt text "${STOCK_ALT}" with a description of the image.`);
  }
  if (/import\s*\{[^}]+\}\s*from\s*['"][^'"]+\.css['"]/.test(text)) {
    errors.push(`${where}: import the component from its .js file. A css import cannot be a component.`);
  }
  if (text.includes('setSelectedContent')) {
    errors.push(`${where}: the drawer reads src/content/projects. Delete the selectedContent switch.`);
  }
  return errors;
}

function knownPaths(projects, sections) {
  const paths = new Set(['/', '/counter', '/fetch-data', '/main-projects']);
  for (const project of projects) {
    paths.add(project.path);
  }
  for (const section of sections) {
    if (section.path) {
      paths.add(section.path);
    }
  }
  return paths;
}

function lintTree(projects, sections) {
  const errors = [];
  const titles = [
    ...projects.map((project) => project.title),
    ...sections.map((section) => section.placeholder).filter(Boolean),
  ];
  const pages = knownPaths(projects, sections);

  for (const file of sourceFiles()) {
    const text = fs.readFileSync(file, 'utf8');
    const rel = path.relative(repoRoot, file);
    const allowStockAlt = rel.endsWith('src/content/parseProject.mjs');
    errors.push(...lintText(text, rel, { allowStockAlt }));

    if (file.endsWith('.js') || file.endsWith('.jsx')) {
      for (const title of titles) {
        if (text.includes(`"${title}"`) || text.includes(`'${title}'`) || text.includes(`\`${title}\``)) {
          errors.push(`${rel}: move "${title}" into the project or section JSON file. The drawer reads that file.`);
        }
      }
    }
  }

  const projectComponentDir = path.join(clientRoot, 'src', 'components', 'projects');
  if (fs.existsSync(projectComponentDir)) {
    errors.push('Delete src/components/projects. Add a JSON file under src/content/projects/<section>/ instead.');
  }

  const cssFiles = sourceFiles().filter((file) => file.endsWith('.css'));
  const fontSizeFiles = cssFiles.filter((file) => /html\s*\{[^}]*font-size/.test(fs.readFileSync(file, 'utf8')));
  if (fontSizeFiles.length !== 1 || !fontSizeFiles[0].endsWith(`${path.sep}NavMenu.css`)) {
    const names = fontSizeFiles.map((file) => path.relative(repoRoot, file)).join(', ') || 'none';
    errors.push(`Set html font-size only in NavMenu.css. Found: ${names}.`);
  }

  for (const project of projects) {
    for (const block of project.blocks || []) {
      if (block.type !== 'figure') {
        continue;
      }
      const image = path.join(publicRoot, block.src.replace(/^\//, ''));
      if (!fs.existsSync(image)) {
        errors.push(`${project.slug}: figure src ${block.src} is not a file in public/.`);
      }
    }
  }

  const referenced = sourceFiles().map((file) => fs.readFileSync(file, 'utf8')).join('\n')
    + walk(contentRoot, (file) => file.endsWith('.json')).map((file) => fs.readFileSync(file, 'utf8')).join('\n')
    + fs.readFileSync(path.join(publicRoot, 'index.html'), 'utf8')
    + fs.readFileSync(path.join(publicRoot, 'manifest.json'), 'utf8');
  for (const file of walk(publicRoot, () => true)) {
    const base = path.basename(file);
    if (base === 'index.html' || base === 'manifest.json') {
      continue;
    }
    if (!referenced.includes(base)) {
      errors.push(`Delete unreferenced public file ${path.relative(repoRoot, file)}, or set it as a figure src.`);
    }
  }

  for (const rel of ['src/App.js', 'src/components/NavMenu.js']) {
    const text = fs.readFileSync(path.join(clientRoot, rel), 'utf8');
    for (const match of text.matchAll(/['"](\/[A-Za-z0-9./_-]*)['"]/g)) {
      const value = match[1];
      if (value.startsWith('/images/') || value.endsWith('.ico') || value.endsWith('.png') || value.endsWith('.jpg')) {
        continue;
      }
      if (!pages.has(value)) {
        errors.push(`${rel}: "${value}" is not a project path or a section path. Add the page under src/content, or remove the link.`);
      }
    }
  }

  return { errors };
}

function replay() {
  const cases = [
    {
      rev: 'edd97272',
      file: 'CircuitCodeCraft/ClientApp/src/AppRoutes.js',
      needle: 'cumputer',
    },
    {
      rev: 'f71b76f3',
      file: 'CircuitCodeCraft/ClientApp/src/components/projects/cumputer/OgooueHvac.js',
      needle: STOCK_ALT,
    },
    {
      rev: '91b51e87',
      file: 'CircuitCodeCraft/ClientApp/src/AppRoutes.js',
      needle: 'import the component from its .js file',
    },
    {
      rev: 'edd97272',
      file: 'CircuitCodeCraft/ClientApp/src/components/MainProjects.js',
      needle: 'selectedContent',
    },
  ];
  const failures = [];
  for (const item of cases) {
    const text = execFileSync('git', ['show', `${item.rev}:${item.file}`], {
      cwd: repoRoot,
      encoding: 'utf8',
    });
    const errors = lintText(text, `${item.rev}:${item.file}`);
    if (!errors.some((error) => error.includes(item.needle))) {
      failures.push(`${item.rev} ${item.file} did not report ${item.needle}`);
    }
  }
  return failures;
}

async function main() {
  const parserUrl = pathToFileURL(path.join(clientRoot, 'src', 'content', 'parseProject.mjs')).href;
  const parser = await import(parserUrl);
  parseProject = parser.parseProject;
  parseSection = parser.parseSection;
  assertCollection = parser.assertCollection;
  STOCK_ALT = parser.STOCK_ALT;

  let collection;
  try {
    collection = loadProjects();
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }

  const replayFailures = replay();
  if (replayFailures.length > 0) {
    console.error(replayFailures.join('\n'));
    process.exit(1);
  }

  const { errors } = lintTree(collection.projects, collection.sections);
  if (errors.length > 0) {
    console.error(errors.join('\n'));
    process.exit(1);
  }

  console.log(`Project check passed for ${collection.projects.length} projects.`);
}

main();
