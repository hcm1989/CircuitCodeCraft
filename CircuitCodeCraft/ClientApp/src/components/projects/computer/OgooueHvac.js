import React, { Component } from 'react';
import GitHubIcon from '@mui/icons-material/GitHub';
import MemoryIcon from '@mui/icons-material/Memory';
import BoltIcon from '@mui/icons-material/Bolt';
import { ProjectPage } from '../ProjectPage';

const REPOS = [
  {
    href: 'https://github.com/hcm1989/Smart-HVAC-Energy-Management',
    name: 'Smart-HVAC-Energy-Management',
    text: 'The whole prototype: the remote modules, the central unit, and the energy meter.',
  },
];

export class OgooueHvac extends Component {
  static displayName = OgooueHvac.name;

  render() {
    return (
      <ProjectPage
        kicker="HVAC · Energy"
        title="Energy Management System for HVAC"
        tags={['ESP32-S2', 'Raspberry Pi', 'Modbus RTU', 'Wi-Fi', 'MQTT']}
        sections={[
          {
            icon: BoltIcon,
            iconColor: '#ffca28',
            heading: 'Overview',
            paragraphs: [
              'This system helps HVAC panels use less energy. It also makes the panels easier to build, maintain, and repair. HVAC means heating, ventilation, and air conditioning. Figure 1 shows the inside of one panel.',
            ],
            figure: {
              src: '/images/p063-panel-interior-labelled-crop.png',
              alt: 'HVAC electrical panel',
              caption: 'Figure 1 — HVAC electrical panel',
            },
          },
          {
            icon: MemoryIcon,
            iconColor: '#00e5ff',
            heading: 'Architecture',
            paragraphs: [
              'Figure 2 shows the prototype. It has one or more remote modules and one central unit. Each remote module uses an ESP32-S2. The central unit is a Raspberry Pi with a 7-inch touchscreen.',
              'The central unit talks to the remote modules over Wi-Fi with MQTT. An energy meter sends its readings to the central unit over Modbus RTU.',
            ],
            figure: {
              src: '/images/p056-system-architecture-crop.png',
              alt: 'Block diagram of the HVAC energy management prototype',
              caption: 'Figure 2 — Block diagram of the prototype',
              wide: true,
            },
          },
          {
            icon: GitHubIcon,
            iconColor: '#00e5ff',
            heading: 'Code',
            paragraphs: ['The code is on GitHub.'],
            repos: REPOS,
          },
        ]}
      />
    );
  }
}
