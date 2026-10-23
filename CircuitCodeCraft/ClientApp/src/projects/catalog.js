import React from 'react';
import { Navigate } from 'react-router-dom';
import { OgooueHvac } from '../components/projects/computer/OgooueHvac';
import { DISCIPLINES, PROJECTS_PATH, defineProject } from './defineProject';

// restore when CircuitCodeCraft and Smart-HVAC-Energy-Management go public
const showPublicSource = false;

const FINISHED = Object.freeze([
  defineProject({
    slug: 'ogooue-hvac',
    title: 'Ogooué HVAC',
    discipline: 'computer',
    source: showPublicSource ? 'https://github.com/hcm1989/Smart-HVAC-Energy-Management' : undefined,
    Page: OgooueHvac,
  }),
]);

function sections() {
  return DISCIPLINES.map((discipline) => Object.freeze({
    id: discipline.id,
    title: discipline.title,
    projects: Object.freeze(
      FINISHED
        .filter((project) => project.discipline === discipline.id)
        .map((project) => Object.freeze({
          slug: project.slug,
          title: project.title,
          href: `${PROJECTS_PATH}/${project.slug}`,
        })),
    ),
  }));
}

function projectRoutes() {
  const projects = sections().flatMap((section) => section.projects);
  const first = projects[0];
  const index = {
    key: 'index',
    index: true,
    path: null,
    element: first ? <Navigate to={first.slug} replace /> : null,
  };
  const children = FINISHED.map((project) => ({
    key: project.slug,
    index: false,
    path: project.slug,
    element: <project.Page source={project.source} />,
  }));
  return [index, ...children];
}

export const catalog = {
  projectsPath: PROJECTS_PATH,
  sections,
  projectRoutes,
};
