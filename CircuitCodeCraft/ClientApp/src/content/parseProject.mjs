'use strict';

const DISCIPLINES = ['electrical', 'computer', 'software'];
const SAMPLE_RENDERS = ['counter-sample', 'fetch-data-sample'];
const SAMPLE_SLUGS = ['traffic', 'smart-home'];
const BLOCK_TYPES = ['title', 'subtitle', 'paragraph', 'figure', 'repository', 'note'];
const STOCK_ALT = 'Generic square placeholder with rounded corners';

const PROJECT_KEYS = new Set([
  'slug',
  'title',
  'section',
  'path',
  'order',
  'defaultPanel',
  'render',
  'blocks',
]);

function push(errors, message) {
  errors.push(message);
}

function parseProject(data, filePath) {
  const where = filePath || 'project file';
  const errors = [];

  if (data === null || typeof data !== 'object' || Array.isArray(data)) {
    throw new Error(
      `${where}: a project file must be a JSON object. Copy src/content/projects/computer/ogooue-hvac.json.`,
    );
  }

  for (const key of Object.keys(data)) {
    if (!PROJECT_KEYS.has(key)) {
      push(
        errors,
        `${where}: delete "${key}". Use slug, title, section, path, order, and either blocks or render.`,
      );
    }
  }

  const slug = data.slug;
  const title = data.title;
  const section = data.section;
  const path = data.path;
  const order = data.order;

  if (typeof slug !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    push(errors, `${where}: slug must be lowercase words separated by single hyphens.`);
  }
  if (typeof title !== 'string' || title.trim() === '') {
    push(errors, `${where}: add a title. This is the drawer label.`);
  }
  if (!DISCIPLINES.includes(section)) {
    push(
      errors,
      `${where}: section "${section}" is not a portfolio section. Use electrical, computer, or software.`,
    );
  }
  if (typeof path !== 'string' || !/^\/[A-Za-z0-9/-]+$/.test(path) || path.endsWith('/')) {
    push(errors, `${where}: path must start with / and must not end with /. Example: /OgooueHvac.`);
  }
  if (!Number.isInteger(order) || order < 1) {
    push(errors, `${where}: set order to a positive integer. The drawer sorts a section by this number.`);
  }

  if (filePath) {
    const parts = filePath.split('/');
    const filename = parts[parts.length - 1];
    const folder = parts[parts.length - 2];
    if (filename && filename !== `${slug}.json`) {
      push(errors, `${where}: rename the file to ${slug}.json so the filename and the slug match.`);
    }
    if (folder && section && folder !== section) {
      push(
        errors,
        `${where}: move the file to src/content/projects/${section}/. The folder is the section.`,
      );
    }
  }

  const hasRender = Object.prototype.hasOwnProperty.call(data, 'render');
  const hasBlocks = Object.prototype.hasOwnProperty.call(data, 'blocks');
  if (hasRender === hasBlocks) {
    push(errors, `${where}: set blocks for a written project, or render for a template page that is already on the site. Do not set both.`);
  }

  if (hasRender) {
    if (!SAMPLE_RENDERS.includes(data.render)) {
      push(
        errors,
        `${where}: render "${data.render}" is not a page. Delete render and add blocks. Copy the blocks in ogooue-hvac.json.`,
      );
    } else if (!SAMPLE_SLUGS.includes(slug)) {
      push(
        errors,
        `${where}: render is only for the existing Traffic and Smart Home template pages. Delete render and write blocks.`,
      );
    }
  }

  if (hasBlocks) {
    parseBlocks(data.blocks, where, errors);
  }

  if (Object.prototype.hasOwnProperty.call(data, 'defaultPanel') && data.defaultPanel !== true) {
    push(errors, `${where}: delete defaultPanel, or set it to true on the one project opened by /main-projects.`);
  }

  if (errors.length > 0) {
    throw new Error(errors.join('\n'));
  }

  return {
    slug,
    title,
    section,
    path,
    order,
    defaultPanel: data.defaultPanel === true,
    render: hasRender ? data.render : null,
    blocks: hasBlocks ? data.blocks : null,
  };
}

function parseBlocks(blocks, where, errors) {
  if (!Array.isArray(blocks) || blocks.length === 0) {
    push(errors, `${where}: blocks must be a non-empty array. Copy ogooue-hvac.json.`);
    return;
  }

  const titles = blocks.filter((block) => block && block.type === 'title');
  if (titles.length !== 1) {
    push(errors, `${where}: add one title block. The renderer uses it as the page heading.`);
  }

  blocks.forEach((block, index) => {
    const at = `${where} blocks[${index}]`;
    if (block === null || typeof block !== 'object' || Array.isArray(block)) {
      push(errors, `${at}: a block must be an object with a type.`);
      return;
    }
    if (!BLOCK_TYPES.includes(block.type)) {
      push(errors, `${at}: type "${block.type}" is unknown. Use ${BLOCK_TYPES.join(', ')}.`);
      return;
    }
    if (block.type === 'figure') {
      parseFigure(block, at, errors);
      return;
    }
    if (block.type === 'repository') {
      parseRepository(block, at, errors);
      return;
    }
    if (typeof block.text !== 'string' || block.text.trim() === '') {
      push(errors, `${at}: add text for the ${block.type} block.`);
    }
  });
}

function parseFigure(block, at, errors) {
  if (typeof block.src !== 'string' || !block.src.startsWith('/images/')) {
    push(errors, `${at}: src must be a file under public/images/, written as /images/<file>.`);
  }
  if (typeof block.alt !== 'string' || block.alt.trim() === '') {
    push(errors, `${at}: add alt text that describes the image.`);
  } else if (block.alt === STOCK_ALT) {
    push(
      errors,
      `${at}: replace alt "${STOCK_ALT}". Write a description of this image.`,
    );
  }
  if (typeof block.caption !== 'string' || block.caption.trim() === '') {
    push(errors, `${at}: add a caption.`);
  }
  if (!Number.isInteger(block.width) || !Number.isInteger(block.height)) {
    push(errors, `${at}: set width and height in pixels.`);
  }
}

function parseRepository(block, at, errors) {
  for (const key of ['heading', 'text', 'label']) {
    if (typeof block[key] !== 'string' || block[key].trim() === '') {
      push(errors, `${at}: add ${key}.`);
    }
  }
  if (typeof block.href !== 'string' || !block.href.startsWith('https://')) {
    push(errors, `${at}: href must be an https URL.`);
  }
}

function parseSection(data, index) {
  const where = `sections.json[${index}]`;
  const errors = [];
  if (data === null || typeof data !== 'object' || Array.isArray(data)) {
    throw new Error(`${where}: a section must be an object.`);
  }
  const allowed = new Set(['id', 'title', 'path', 'placeholder']);
  for (const key of Object.keys(data)) {
    if (!allowed.has(key)) {
      push(errors, `${where}: delete "${key}". A section has id, title, and, for an empty section, path and placeholder.`);
    }
  }
  if (!DISCIPLINES.includes(data.id)) {
    push(errors, `${where}: id must be electrical, computer, or software.`);
  }
  if (typeof data.title !== 'string' || data.title.trim() === '') {
    push(errors, `${where}: add a title.`);
  }
  const hasPath = Object.prototype.hasOwnProperty.call(data, 'path');
  const hasPlaceholder = Object.prototype.hasOwnProperty.call(data, 'placeholder');
  if (hasPath !== hasPlaceholder) {
    push(errors, `${where}: set path and placeholder together, or omit both for a section that only opens a submenu.`);
  }
  if (hasPlaceholder && (typeof data.placeholder !== 'string' || data.placeholder.trim() === '')) {
    push(errors, `${where}: add the placeholder sentence.`);
  }
  if (hasPath && (typeof data.path !== 'string' || !/^\/[A-Za-z0-9/-]+$/.test(data.path))) {
    push(errors, `${where}: path must start with /.`);
  }
  if (errors.length > 0) {
    throw new Error(errors.join('\n'));
  }
  return {
    id: data.id,
    title: data.title,
    path: hasPath ? data.path : null,
    placeholder: hasPlaceholder ? data.placeholder : null,
  };
}

function assertCollection(projects, sections) {
  const errors = [];
  const ids = sections.map((section) => section.id);
  if (ids.length !== DISCIPLINES.length || DISCIPLINES.some((id) => !ids.includes(id))) {
    push(errors, 'sections.json must list electrical, computer, and software once each.');
  }

  const seenSlug = new Set();
  const seenPath = new Set();
  const seenOrder = new Set();
  let defaults = 0;

  for (const section of sections) {
    if (section.path) {
      if (seenPath.has(section.path)) {
        push(errors, `Duplicate path ${section.path}. Each path belongs to one page.`);
      }
      seenPath.add(section.path);
    }
  }

  for (const project of projects) {
    if (seenSlug.has(project.slug)) {
      push(errors, `Duplicate slug ${project.slug}.`);
    }
    seenSlug.add(project.slug);
    if (seenPath.has(project.path)) {
      push(errors, `Duplicate path ${project.path}. Each path belongs to one page.`);
    }
    seenPath.add(project.path);
    const orderKey = `${project.section}:${project.order}`;
    if (seenOrder.has(orderKey)) {
      push(errors, `${project.slug}: another ${project.section} project already uses order ${project.order}.`);
    }
    seenOrder.add(orderKey);
    if (project.defaultPanel) {
      defaults += 1;
    }
  }

  if (defaults !== 1) {
    push(errors, 'Mark exactly one project with defaultPanel true. /main-projects opens that project.');
  }

  if (errors.length > 0) {
    throw new Error(errors.join('\n'));
  }
}

export {
  DISCIPLINES,
  SAMPLE_RENDERS,
  SAMPLE_SLUGS,
  STOCK_ALT,
  parseProject,
  parseSection,
  assertCollection,
};
