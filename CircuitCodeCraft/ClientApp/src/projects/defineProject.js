'use strict';

const DISCIPLINES = Object.freeze([
  Object.freeze({ id: 'electrical', title: 'Electrical' }),
  Object.freeze({ id: 'computer', title: 'Computer' }),
  Object.freeze({ id: 'software', title: 'Software' }),
]);

const PROJECTS_PATH = '/main-projects';

const PLACEHOLDER_TITLES = Object.freeze([
  'Electrical Content',
  'Software Content',
]);

const TEMPLATE_PAGES = Object.freeze([
  'Counter',
  'FetchData',
  'WeatherForecast',
]);

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const ALLOWED_KEYS = new Set([
  'slug',
  'title',
  'discipline',
  'source',
  'Page',
  'imageTitle',
  'imageAlt',
  'images',
]);

function distance(left, right) {
  const rows = Array.from({ length: left.length + 1 }, (_, index) => [index]);
  for (let column = 0; column <= right.length; column += 1) {
    rows[0][column] = column;
  }
  for (let i = 1; i <= left.length; i += 1) {
    for (let j = 1; j <= right.length; j += 1) {
      const cost = left[i - 1] === right[j - 1] ? 0 : 1;
      rows[i][j] = Math.min(
        rows[i - 1][j] + 1,
        rows[i][j - 1] + 1,
        rows[i - 1][j - 1] + cost,
      );
    }
  }
  return rows[left.length][right.length];
}

function suggestionFor(discipline) {
  const ids = DISCIPLINES.map((item) => item.id);
  const close = ids.filter((id) => distance(discipline, id) <= 2);
  return close.length === 1 ? close[0] : null;
}

function defineProject(input) {
  if (input === null || typeof input !== 'object' || Array.isArray(input)) {
    throw new Error('defineProject expects slug, title, discipline, and Page.');
  }

  for (const key of Object.keys(input)) {
    if (!ALLOWED_KEYS.has(key)) {
      throw new Error(
        `Unknown field "${key}" on a project. Delete it. The catalog derives the route from the slug.`,
      );
    }
  }

  const { slug, title, discipline, source, Page, imageTitle, imageAlt, images } = input;
  if (typeof slug !== 'string' || !SLUG.test(slug)) {
    throw new Error(
      `Project slug "${slug}" must be lowercase letters, numbers, and single hyphens.`,
    );
  }
  if (typeof title !== 'string' || title.trim() === '') {
    throw new Error(`Project "${slug}" needs a title.`);
  }
  if (PLACEHOLDER_TITLES.includes(title)) {
    throw new Error(
      `Project "${slug}" uses the placeholder "${title}". Delete the project. Empty disciplines are not finished projects.`,
    );
  }

  const ids = DISCIPLINES.map((item) => item.id);
  if (!ids.includes(discipline)) {
    const suggestion = suggestionFor(String(discipline));
    const rename = suggestion
      ? `Rename it to "${suggestion}". `
      : 'Rename it to one of electrical, computer, software. ';
    throw new Error(
      `Project "${slug}" declares discipline "${discipline}". ${rename}Disciplines are electrical, computer, software.`,
    );
  }

  if (source !== undefined && (typeof source !== 'string' || !source.startsWith('https://'))) {
    throw new Error(`Project "${slug}" source must be an https URL.`);
  }

  if (typeof Page !== 'function') {
    throw new Error(
      `Project "${slug}" Page must be a component function or class. Pass the component itself.`,
    );
  }

  if (imageTitle !== undefined && (typeof imageTitle !== 'string' || imageTitle.trim() === '')) {
    throw new Error(`Project "${slug}" imageTitle must be text.`);
  }
  if (imageAlt !== undefined && (typeof imageAlt !== 'string' || imageAlt.trim() === '')) {
    throw new Error(`Project "${slug}" imageAlt must be text.`);
  }
  if (images !== undefined) {
    if (!Array.isArray(images)) {
      throw new Error(`Project "${slug}" images must list a title and alt for each figure.`);
    }
    for (let index = 0; index < images.length; index += 1) {
      const image = images[index];
      const titleOk = image && typeof image.title === 'string' && image.title.trim() !== '';
      const altOk = image && typeof image.alt === 'string' && image.alt.trim() !== '';
      if (!titleOk || !altOk) {
        throw new Error(`Project "${slug}" images must list a title and alt for each figure.`);
      }
    }
  }

  const pageName = Page.displayName || Page.name;
  if (TEMPLATE_PAGES.includes(pageName)) {
    throw new Error(
      `Project "${slug}" registers the template page ${pageName}. Remove it from the catalog. Add a finished project in src/projects/catalog.js.`,
    );
  }

  const storedImages = images === undefined
    ? undefined
    : Object.freeze(images.map((image) => Object.freeze({
      title: image.title,
      alt: image.alt,
    })));

  return Object.freeze({
    slug,
    title,
    discipline,
    source,
    Page,
    imageTitle,
    imageAlt,
    images: storedImages,
  });
}

module.exports = {
  DISCIPLINES,
  PROJECTS_PATH,
  PLACEHOLDER_TITLES,
  TEMPLATE_PAGES,
  defineProject,
};
