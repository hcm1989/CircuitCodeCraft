import React from 'react';
import { ProjectArticle } from '../ProjectArticle';

const SHORT = 'Sentinel is an I2C input board I designed for the switchboard of SuperIntelligentHome. It uses two PCF8575 chips to give 32 inputs, each with a status LED and screw terminals, and 24 of them are in use. It reads the state of the breakers, the contactors and the panel door.';

const LONGER = [
  'Sentinel is an input board I designed to see what is happening inside my switchboard. It sits in the switchboard and reads the state of the breakers, the contactors and the panel door.',
  'The board uses two PCF8575 chips on the I2C bus, at addresses 0x20 and 0x21. Together they give 32 inputs, each with a status LED and screw terminals, and 24 of them are in use today. Sentinel only reads inputs and does not switch anything.',
  'The PCB is marked "HMateus CyberHome 03.2025".',
];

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
    <ProjectArticle
      title="Sentinel"
      linkNames={['SuperIntelligentHome']}
      blocks={[
        { text: SHORT },
        FIGURES[0],
        ...LONGER.map((text) => ({ text })),
      ]}
    />
  );
}

Sentinel.displayName = 'Sentinel';
