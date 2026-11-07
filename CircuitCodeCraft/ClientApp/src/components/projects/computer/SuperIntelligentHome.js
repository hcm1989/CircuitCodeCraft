import React from 'react';
import { ProjectArticle } from '../ProjectArticle';

const SHORT = 'SuperIntelligentHome is a smart home system I designed and built for my own house, from the Switchboard up to the software. Asteroid M, a control hub with a Raspberry Pi, an ESP32-S3 and a relay module, switches the house circuits through contactors in the Switchboard. Sentinel reads the state of the Switchboard, Mystique sends the energy meter readings over Wi-Fi, and Apocalypse runs local AI. I control and monitor everything with Magneto, my own app, which runs on my desktop computer and is shown on a tablet.';

const LONGER = [
  'SuperIntelligentHome is a smart home system I designed and built for my own house. I worked on every layer, from the wiring in the Switchboard up to the software. I rebuilt the main house Switchboard. It has a separate box for Sentinel, the I2C expansion I/O, a separate box for the PCB terminal blocks, and a separate box for Mystique, the RS485-to-Wi-Fi converter for the energy meter. I wired the manual command so it controls the power circuits. I also added a door sensor and addressable LED strips.',
  'At the centre is Asteroid M, a control hub with a Raspberry Pi, an ESP32-S3 and a relay module. It sits in a sealed box with a clear cover. The relay outputs drive the lights and appliances. The box also has plenty of I/O, a temperature sensor and cooling fans, and there is room to grow. It is wired to the Switchboard, where it switches each circuit on or off through contactors K1 to K9 and a bus contactor, KB. The circuits include the kitchen, the bathroom, the lighting and the sockets. The Raspberry Pi also runs the MQTT broker and Home Assistant.',
  'Around the hub, I built smaller parts with one clear job each. Sentinel reads the state of the breakers, the contactors and the panel door. Mystique reads the energy meter and sends the readings over Wi-Fi. Apocalypse, an NVIDIA Jetson Orin Nano, runs local AI on the home network. The hardware has been finished since January 2026. I am now working on the software layer: MQTT messaging, Home Assistant integration, and the web and desktop dashboard, Magneto. I control and monitor the whole house with Magneto, my own app. It has a web version and a desktop version, and both run on my desktop computer. A tablet shows the web page or the desktop app.',
];

export const FIGURES = Object.freeze([
  Object.freeze({
    src: '/images/superintelligenthome-diagram.png',
    title: 'SuperIntelligentHome system overview',
    alt: 'Diagram of SuperIntelligentHome. The switchboard with Sentinel and Mystique is connected to the Asteroid M hub (Raspberry Pi, ESP32-S3 and relay module). The hub, an NVIDIA Jetson Orin Nano (Apocalypse) and a tablet dashboard connect over Wi-Fi.',
    maxWidth: 1600,
  }),
  Object.freeze({
    src: '/images/superintelligenthome-photo.jpg',
    title: 'The SuperIntelligentHome switchboard',
    alt: 'Open switchboard in a wooden box. At the top left are three clear boxes with electronics. On the right are rows of labelled breakers and contactors, a power supply and a lot of wiring.',
    maxWidth: 1149,
  }),
]);

export function SuperIntelligentHome() {
  return (
    <ProjectArticle
      title="SuperIntelligentHome"
      linkNames={['Sentinel', 'Mystique']}
      blocks={[
        { text: SHORT },
        FIGURES[0],
        { text: LONGER[0] },
        { text: LONGER[1] },
        FIGURES[1],
        { text: LONGER[2] },
      ]}
    />
  );
}

SuperIntelligentHome.displayName = 'SuperIntelligentHome';
