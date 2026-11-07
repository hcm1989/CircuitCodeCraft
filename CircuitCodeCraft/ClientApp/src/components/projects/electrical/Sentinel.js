import React from 'react';
import { ProjectArticle } from '../ProjectArticle';

const SHORT = 'Sentinel is an I2C input board I designed for the switchboard of SuperIntelligentHome. It uses two PCF8575 chips to give 32 inputs, each with a status LED and screw terminals, and 24 of them are in use. It reads the state of the breakers, the contactors and the panel door.';

const LONGER = [
  'Sentinel is an input board I designed to see what is happening inside my switchboard. The controller needed more signals than the microcontroller pins could give, so in March 2025 I designed my own custom PCB. It reads the state of the breakers, the contactors and the panel door. I mounted it in a sealed box with a clear lid and a cable gland, in the switchboard. Sentinel is a main building block of SuperIntelligentHome.',
  'The board uses two PCF8575 chips on one I2C bus, at addresses 0x20 and 0x21. Together they give 32 inputs from only two signal wires, and 24 of them are in use today. Each input has its own indicator LED and a screw terminal, so wiring and fault-finding are quick. Sentinel only reads inputs and does not switch anything.',
  'After the PCB arrived, I soldered all the components. I tested the I2C communication with an ESP32 and both PCF8575 expanders.',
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
