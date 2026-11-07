import React from 'react';
import { ProjectArticle } from '../ProjectArticle';

const SHORT = 'Mystique is a small energy monitoring device I built for SuperIntelligentHome. An ESP-01 with an RS485 module reads the Socomec Countis E03 energy meter over Modbus, about every 10 seconds. It then sends power, voltage, current, frequency and energy over Wi-Fi using MQTT.';

const LONGER = [
  'Mystique is the part of SuperIntelligentHome that measures the energy used in my house. The energy meter speaks RS485 Modbus, but the rest of SuperIntelligentHome talks over Wi-Fi, so I designed Mystique as a compact converter. I built it to read the Socomec Countis E03 energy meter and share its data with the rest of the system.',
  'The device uses an ESP-01 with a MAX485 module. It talks to the meter over Modbus RTU (19200 baud, 8N1), using function code 3, and asks for new values about every 10 seconds. I prototyped it on the bench, designed a custom PCB for it, and mounted it with its own small power supply in a sealed box with a clear lid.',
  'Mystique then publishes the readings over Wi-Fi using MQTT: power in watts, voltage in volts, current in amps, frequency in hertz and energy in watt-hours. It sends them to the home network with no extra cables. This gives the rest of SuperIntelligentHome live energy data to work with. It sits in the switchboard next to the other control boxes.',
];

export const FIGURES = Object.freeze([
  Object.freeze({
    src: '/images/mystique.jpg',
    title: 'Mystique energy meter reader',
    alt: 'An ESP-01 Wi-Fi module on a blue RS485 board, powered on with red and blue LEDs lit and wires in its screw terminals. An empty black PCB lies next to it.',
    maxWidth: 700,
  }),
]);

export function Mystique() {
  return (
    <ProjectArticle
      title="Mystique"
      linkNames={['SuperIntelligentHome']}
      blocks={[
        { text: SHORT },
        FIGURES[0],
        ...LONGER.map((text) => ({ text })),
      ]}
    />
  );
}

Mystique.displayName = 'Mystique';
