import React from 'react';
import { ProjectArticle } from '../ProjectArticle';

const SHORT = 'The ESP32-S3 controller in my SuperIntelligentHome system. Sabretooth is the ESP32-S3 board and firmware inside the Asteroid M hub of SuperIntelligentHome. It sits in a sealed box with a clear lid, together with a Raspberry Pi (Magneto) and a 16-channel relay module. I designed and built this box, and I installed it in my house. It is the part of the system that talks to the switchboard: it switches the house circuits and it reads the state of the panel.';

const LONGER = [
  'Sabretooth turns house circuits on and off. Its 16 relays drive the contactors in the switchboard, including the kitchen, the bathroom, the lighting and the sockets. It also reads the Sentinel input board, so it can see the state of the breakers, the contactors and the panel door. A sensor in the box measures temperature and humidity. Two fans cool the box, and Sabretooth can switch them on or off. It can also switch LED strips and a light on the switchboard.',
  'The switchboard has one manual hand selector. There are no Manual/Auto switches for each relay. I wired this selector so I can still control the power circuits by hand.',
  'Sabretooth tells the rest of the system when it is online or offline. I monitor and control it with Magneto, my web and desktop app.',
  'The board is an ESP32-S3. It connects over Wi-Fi and uses MQTT to talk to the MQTT broker on Magneto, the Raspberry Pi. All messages use the prefix qe/asteroid-m/. The relays are driven through a PCF9535 chip on an I2C bus. Sentinel is read through two PCF8575 chips on a second I2C bus. A DHT sensor provides the temperature and humidity readings. I build the firmware with PlatformIO and flash it onto the board myself.',
  'My role is the hardware and the installation: I designed the box, I wired it to the switchboard, and I flash the firmware. I work with my team on the firmware and on how Sabretooth connects to Magneto, Sentinel and Mystique.',
  'This work taught me how to combine a microcontroller, I2C expander boards and MQTT, so the house can be controlled from software. It also taught me to keep a simple manual control on the panel, so I can take over the power circuits by hand when I need to.',
  'Tech stack: ESP32-S3 · PlatformIO (Arduino) · MQTT · PCF9535 (relays) · PCF8575 (Sentinel inputs) · DHT sensor · FastLED · IRF520 fan drivers',
];

export const FIGURES = Object.freeze([
  Object.freeze({
    src: '/images/sabretooth-hub.jpg',
    title: 'The Asteroid M hub: Raspberry Pi, ESP32-S3 (Sabretooth), relay module, fans and sensors.',
    alt: 'The Asteroid M hub, with the Raspberry Pi, the ESP32-S3 (Sabretooth), the relay module, fans and a temperature sensor, in a sealed box with a clear lid.',
    maxWidth: 1149,
  }),
  Object.freeze({
    src: '/images/sabretooth-hub-lit.jpg',
    title: 'The same box from above, with the lights on.',
    alt: 'Top view of the same hub with the lights on, showing the ESP32-S3, the relay module and the Raspberry Pi.',
    maxWidth: 698,
  }),
  Object.freeze({
    src: '/images/sabretooth-switchboard.jpg',
    title: 'The house switchboard. Sabretooth drives the contactors and reads Sentinel.',
    alt: 'The house switchboard, with Sentinel, Mystique, the breakers and the contactors.',
    maxWidth: 1149,
  }),
  Object.freeze({
    src: '/images/sabretooth-overview.png',
    title: 'How Sabretooth fits into SuperIntelligentHome.',
    alt: 'System overview: the switchboard (with Sentinel and Mystique), the Asteroid M hub, Apocalypse and the tablet dashboard.',
    maxWidth: 1600,
  }),
  Object.freeze({
    src: '/images/sabretooth-leds.jpg',
    title: 'The switchboard with the LED lighting on. Sabretooth can switch these LED strips.',
    alt: 'The switchboard with the LED lighting on.',
    maxWidth: 1149,
  }),
]);

export function Sabretooth() {
  return (
    <ProjectArticle
      title="Sabretooth"
      linkNames={['SuperIntelligentHome', 'Mystique', 'Sentinel']}
      blocks={[
        { text: SHORT },
        FIGURES[0],
        { text: LONGER[0] },
        { text: LONGER[1] },
        { text: LONGER[2] },
        FIGURES[1],
        FIGURES[2],
        { text: LONGER[3] },
        FIGURES[3],
        FIGURES[4],
        { text: LONGER[4] },
        { text: LONGER[5] },
        { text: LONGER[6] },
      ]}
    />
  );
}

Sabretooth.displayName = 'Sabretooth';
