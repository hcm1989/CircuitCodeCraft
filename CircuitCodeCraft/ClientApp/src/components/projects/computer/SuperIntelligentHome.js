import React from 'react';
import { Link } from 'react-router-dom';
import GitHubIcon from '@mui/icons-material/GitHub';
import HubIcon from '@mui/icons-material/Hub';
import MemoryIcon from '@mui/icons-material/Memory';
import { ProjectPage } from '../ProjectPage';

export const FIGURES = Object.freeze([
  Object.freeze({
    src: '/images/superintelligenthome-diagram.png',
    title: 'SuperIntelligentHome system overview',
    alt: 'Diagram of SuperIntelligentHome. The switchboard with Sentinel and Mystique is connected to the Asteroid M hub (Raspberry Pi, ESP32-S3 and relay module). The hub, an NVIDIA Jetson Orin Nano (Apocalypse) and a tablet dashboard connect over Wi-Fi.',
    maxWidth: 1600,
  }),
  Object.freeze({
    src: '/images/superintelligenthome-switchboard-before.jpg',
    title: 'The switchboard before SuperIntelligentHome',
    alt: 'Wooden cabinet with a cork back. Keys hang at the top. A single breaker sits on the left and a small row of breakers sits on the right, with grey conduit leaving the bottom.',
    maxWidth: 1400,
  }),
  Object.freeze({
    src: '/images/superintelligenthome-switchboard.jpg',
    title: 'The SuperIntelligentHome switchboard',
    alt: 'The same wooden cabinet after the system was built. Three clear boxes glow blue and red above the original breaker. A large panel on the right holds rows of breakers behind a smoked cover.',
    maxWidth: 1600,
  }),
]);

export function SuperIntelligentHome() {
  return (
    <ProjectPage
      kicker="Home system"
      title="SuperIntelligentHome"
      tags={['Raspberry Pi', 'ESP32-S3', 'MQTT', 'Wi-Fi', 'AI', 'NVIDIA Jetson Orin Nano']}
      sections={[
        {
          icon: HubIcon,
          iconColor: '#00e5ff',
          heading: 'Overview',
          paragraphs: [
            'SuperIntelligentHome is the smart home system I designed and built for my own house. It starts in the switchboard and goes up to the software I use every day. Figure 1 shows how the parts fit together.',
          ],
          figure: {
            src: FIGURES[0].src,
            alt: FIGURES[0].alt,
            caption: 'Figure 1 — System overview',
            wide: true,
          },
        },
        {
          icon: MemoryIcon,
          iconColor: '#7c4dff',
          heading: 'How it works',
          paragraphs: [
            'The centre is Asteroid M. It has a Raspberry Pi, an ESP32-S3 and a relay module. In the switchboard it turns the house circuits on and off through contactors K1 to K9, and a bus contactor, KB. The Raspberry Pi also runs the MQTT broker and Home Assistant, so the parts can share data. Figure 2 shows the cabinet before the system. Figure 3 shows the same cabinet now.',
            <>
              <Link to="/main-projects/sentinel">Sentinel</Link>
              {' reads the breakers, the contactors and the panel door. '}
              <Link to="/main-projects/mystique">Mystique</Link>
              {' reads the energy meter and sends the readings over Wi-Fi. Apocalypse is an NVIDIA Jetson Orin Nano that runs AI on the home network. I control and watch the house with Magneto, my own app. It has a web version and a desktop version, both on my desktop computer. A tablet shows one of them.'}
            </>,
          ],
          figures: [
            {
              src: FIGURES[1].src,
              alt: FIGURES[1].alt,
              caption: 'Figure 2 — How it started',
            },
            {
              src: FIGURES[2].src,
              alt: FIGURES[2].alt,
              caption: 'Figure 3 — The switchboard',
            },
          ],
        },
        {
          icon: GitHubIcon,
          iconColor: '#00e5ff',
          heading: 'Code',
          paragraphs: ['The code is on GitHub.'],
          repos: [
            {
              href: 'https://github.com/hcm1989/Super-Intelligent-Home',
              name: 'Super-Intelligent-Home',
              text: 'The home system code: Magneto, Mystique, Apocalypse and the related parts.',
            },
          ],
        },
      ]}
    />
  );
}

SuperIntelligentHome.displayName = 'SuperIntelligentHome';
