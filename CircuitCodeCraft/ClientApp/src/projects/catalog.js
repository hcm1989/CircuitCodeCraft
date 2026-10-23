import React from 'react';
import { Navigate } from 'react-router-dom';
import { Mystique, FIGURES as mystiqueFigures } from '../components/projects/computer/Mystique';
import { OgooueHvac } from '../components/projects/computer/OgooueHvac';
import { SuperIntelligentHome, FIGURES as homeFigures } from '../components/projects/computer/SuperIntelligentHome';
import { Sentinel, FIGURES as sentinelFigures } from '../components/projects/electrical/Sentinel';
import { DISCIPLINES, PROJECTS_PATH, defineProject } from './defineProject';

// restore when CircuitCodeCraft and Smart-HVAC-Energy-Management go public
const showPublicSource = false;

const FINISHED = Object.freeze([
  defineProject({
    slug: 'superintelligenthome',
    title: 'SuperIntelligentHome',
    discipline: 'computer',
    images: homeFigures,
    Page: SuperIntelligentHome,
  }),
  defineProject({
    slug: 'mystique',
    title: 'Mystique',
    discipline: 'computer',
    images: mystiqueFigures,
    Page: Mystique,
  }),
  defineProject({
    slug: 'ogooue-hvac',
    title: 'Ogooué HVAC',
    discipline: 'computer',
    source: showPublicSource ? 'https://github.com/hcm1989/Smart-HVAC-Energy-Management' : undefined,
    Page: OgooueHvac,
  }),
  defineProject({
    slug: 'sentinel',
    title: 'Sentinel',
    discipline: 'electrical',
    images: sentinelFigures,
    Page: Sentinel,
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
