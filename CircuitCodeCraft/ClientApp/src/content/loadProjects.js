import sectionsData from './sections.json';
import { assertCollection, parseProject, parseSection } from './parseProject.mjs';

const context = require.context('./projects', true, /\.json$/);

const projects = context.keys().map((key) => parseProject(context(key), key));
const sections = sectionsData.map((section, index) => parseSection(section, index));

assertCollection(projects, sections);

projects.sort((left, right) => left.order - right.order);

const defaultProject = projects.find((project) => project.defaultPanel);

export { projects, sections, defaultProject };
