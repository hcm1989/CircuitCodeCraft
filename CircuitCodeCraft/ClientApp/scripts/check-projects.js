'use strict';

const fs = require('fs');
const path = require('path');
const { defineProject } = require('../src/projects/defineProject');

function Page() {
  return null;
}

const PAST_MISTAKES = [
  {
    name: 'traffic-counter',
    input: {
      slug: 'traffic',
      title: 'Traffic',
      discipline: 'computer',
      Page: Object.assign(function Counter() { return null; }, { displayName: 'Counter' }),
    },
    expect: 'Project "traffic" registers the template page Counter. Remove it from the catalog. Add a finished project in src/projects/catalog.js.',
  },
  {
    name: 'smart-home-fetch',
    input: {
      slug: 'smart-home',
      title: 'Smart Home',
      discipline: 'computer',
      Page: Object.assign(function FetchData() { return null; }, { displayName: 'FetchData' }),
    },
    expect: 'Project "smart-home" registers the template page FetchData. Remove it from the catalog. Add a finished project in src/projects/catalog.js.',
  },
  {
    name: 'electrical-placeholder',
    input: {
      slug: 'panel',
      title: 'Electrical Content',
      discipline: 'electrical',
      Page,
    },
    expect: 'Project "panel" uses the placeholder "Electrical Content". Delete the project. Empty disciplines are not finished projects.',
  },
  {
    name: 'cumputer-discipline',
    input: {
      slug: 'ogooue-hvac',
      title: 'Ogooué HVAC',
      discipline: 'cumputer',
      Page,
    },
    expect: 'Project "ogooue-hvac" declares discipline "cumputer". Rename it to "computer". Disciplines are electrical, computer, software.',
  },
];

function rejection(input) {
  try {
    defineProject(input);
    return null;
  } catch (error) {
    return error.message;
  }
}

function finishedProjectFault() {
  function OgooueHvac() {
    return null;
  }
  OgooueHvac.displayName = 'OgooueHvac';
  try {
    defineProject({
      slug: 'ogooue-hvac',
      title: 'Ogooué HVAC',
      discipline: 'computer',
      Page: OgooueHvac,
    });
    return null;
  } catch (error) {
    return `The finished HVAC project was rejected. ${error.message}`;
  }
}

function liveCatalogFaults() {
  const catalogPath = path.join(__dirname, '../src/projects/catalog.js');
  const source = fs.readFileSync(catalogPath, 'utf8');
  const banned = [
    ['cumputer', 'Rename the discipline to "computer" in src/projects/catalog.js.'],
    ['components/Counter', 'Remove Counter from src/projects/catalog.js. It is a template page.'],
    ['components/FetchData', 'Remove FetchData from src/projects/catalog.js. It is a template page.'],
    ['WeatherForecast', 'Remove WeatherForecast from src/projects/catalog.js. It is a template page.'],
    ['Electrical Content', 'Delete the placeholder project from src/projects/catalog.js.'],
    ['Software Content', 'Delete the placeholder project from src/projects/catalog.js.'],
  ];
  return banned
    .filter(([token]) => source.includes(token))
    .map(([, message]) => message);
}

function replayFaults() {
  return PAST_MISTAKES.flatMap((mistake) => {
    const message = rejection(mistake.input);
    if (message === mistake.expect) {
      return [message];
    }
    if (message === null) {
      return [`${mistake.name} was accepted. defineProject must reject it.`];
    }
    return [`${mistake.name} threw an unexpected message: ${message}`];
  });
}

function main() {
  const replay = process.argv.includes('--replay');
  const faults = replay
    ? replayFaults()
    : [finishedProjectFault(), ...liveCatalogFaults()].filter(Boolean);
  if (replay) {
    const accepted = faults.some((line) => line.endsWith('defineProject must reject it.'));
    for (const line of faults) {
      console.error(line);
    }
    process.exit(accepted ? 2 : 1);
  }
  if (faults.length > 0) {
    for (const line of faults) {
      console.error(line);
    }
    process.exit(1);
  }
}

main();
