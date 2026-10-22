'use strict';

const fs = require('fs');
const path = require('path');
const { defineProject } = require('../src/projects/defineProject');

function Page() {
  return null;
}

const PLACEHOLDER_ALT = 'Generic square placeholder with rounded corners';

const REAL_ALT_TEXT = [
  'Figure 1 - HVAC electrical panel.',
  'Figure 2 - Block diagram of the prototype.',
  'Hélder Mateus',
  'Circuit Code Craft',
  'Grey electrical enclosure with a touch screen in the door showing the Ogooué energy-management dashboard for the HVAC fans.',
  'Block diagram of the Ogooué HVAC system: power and control panel, ESP32-S2 remote module and Raspberry Pi central unit linked by Wi-Fi and RS485.',
  'Inside the Ogooué HVAC prototype panel, with protection devices, contactors and the drive labelled.',
  'Software architecture of the central unit: Django, Channels, Celery, Redis, SQLite and the MQTT broker connected to the ESP32 module.',
  'Wiring schematic of the ESP32-S2 remote module with optocoupler inputs and relay outputs.',
  'Mgert Engenharia logo',
  'Ogooué HVAC: smart HVAC panel prototype with touch-screen control',
];

function placeholderAltFault(source, fileLabel) {
  if (!source.includes(PLACEHOLDER_ALT)) {
    return null;
  }
  return `${fileLabel} uses the placeholder alt "${PLACEHOLDER_ALT}". Replace it with the figure caption. Register the project in src/projects/catalog.js.`;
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

function projectPageAltFaults() {
  const root = path.join(__dirname, '../src/components/projects');
  const files = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (entry.name.endsWith('.js')) {
        files.push(full);
      }
    }
  };
  walk(root);
  return files.flatMap((file) => {
    const source = fs.readFileSync(file, 'utf8');
    const label = path.relative(path.join(__dirname, '..'), file).split(path.sep).join('/');
    const fault = placeholderAltFault(source, label);
    return fault ? [fault] : [];
  });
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
  const recordFaults = PAST_MISTAKES.flatMap((mistake) => {
    const message = rejection(mistake.input);
    if (message === mistake.expect) {
      return [message];
    }
    if (message === null) {
      return [`${mistake.name} was accepted. defineProject must reject it.`];
    }
    return [`${mistake.name} threw an unexpected message: ${message}`];
  });
  const altFault = placeholderAltFault(
    `<img alt="${PLACEHOLDER_ALT}" />`,
    'src/components/projects/computer/Example.js',
  );
  const altExpected = `src/components/projects/computer/Example.js uses the placeholder alt "${PLACEHOLDER_ALT}". Replace it with the figure caption. Register the project in src/projects/catalog.js.`;
  const altFaults = altFault === altExpected
    ? [altFault]
    : ['placeholder alt was not rejected. The check must reject stock placeholder alt text.'];
  const realAltFlagged = REAL_ALT_TEXT.some((text) => placeholderAltFault(text, 'hvac') !== null);
  const realAltFaults = realAltFlagged
    ? ['HVAC caption or logo alt was flagged. Those strings are real copy.']
    : [];
  return [...recordFaults, ...altFaults, ...realAltFaults];
}

function main() {
  const replay = process.argv.includes('--replay');
  const faults = replay
    ? replayFaults()
    : [finishedProjectFault(), ...liveCatalogFaults(), ...projectPageAltFaults()].filter(Boolean);
  if (replay) {
    const accepted = faults.some((line) =>
      line.endsWith('defineProject must reject it.')
      || line.startsWith('placeholder alt was not rejected')
      || line.startsWith('HVAC caption or logo alt was flagged'));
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
