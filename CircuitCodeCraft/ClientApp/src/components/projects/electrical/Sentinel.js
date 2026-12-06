import React from 'react';
import { Link } from 'react-router-dom';
import SensorsIcon from '@mui/icons-material/Sensors';
import MemoryIcon from '@mui/icons-material/Memory';
import { ProjectPage } from '../ProjectPage';

export const FIGURES = Object.freeze([
  Object.freeze({
    src: '/images/sentinel.jpg',
    title: 'Sentinel input board',
    alt: 'Sentinel input board with two blue PCF8575 modules in the middle, rows of small white status LEDs and green screw terminals on each side.',
    maxWidth: 980,
  }),
]);

export function Sentinel() {
  return (
    <ProjectPage
      kicker="Switchboard"
      title="Sentinel"
      tags={['I2C', 'PCF8575']}
      sections={[
        {
          icon: SensorsIcon,
          iconColor: '#ffca28',
          heading: 'Overview',
          paragraphs: [
            <>
              {'Sentinel is an input board I designed for the switchboard of '}
              <Link to="/main-projects/superintelligenthome">SuperIntelligentHome</Link>
              {'. It reads the breakers, the contactors and the panel door. It only reads. It does not switch anything.'}
            </>,
          ],
          figure: {
            src: FIGURES[0].src,
            alt: FIGURES[0].alt,
            caption: 'Figure 1 — Sentinel input board',
          },
        },
        {
          icon: MemoryIcon,
          iconColor: '#00e5ff',
          heading: 'The board',
          paragraphs: [
            'The board uses two PCF8575 chips on the I2C bus, at addresses 0x20 and 0x21. Together they give 32 inputs. Each input has a status LED and screw terminals, and 24 of them are in use.',
            'The PCB is marked “HMateus CyberHome 03.2025”.',
          ],
        },
      ]}
    />
  );
}

Sentinel.displayName = 'Sentinel';
