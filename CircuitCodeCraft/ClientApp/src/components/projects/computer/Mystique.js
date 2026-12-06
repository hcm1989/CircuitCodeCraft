import React from 'react';
import { Link } from 'react-router-dom';
import BoltIcon from '@mui/icons-material/Bolt';
import SettingsInputAntennaIcon from '@mui/icons-material/SettingsInputAntenna';
import ViewInArIcon from '@mui/icons-material/ViewInAr';
import { ProjectPage } from '../ProjectPage';

export const FIGURES = Object.freeze([
  Object.freeze({
    src: '/images/mystique.jpg',
    title: 'Mystique energy meter reader',
    alt: 'An ESP-01 Wi-Fi module on a blue RS485 board, powered on with red and blue LEDs lit and wires in its screw terminals. An empty black PCB lies next to it.',
    maxWidth: 700,
  }),
  Object.freeze({
    src: '/images/mystique-3d.jpg',
    title: '3D model of Mystique',
    alt: 'A 3D model of Mystique in a clear plastic box. An ESP-01 and a blue RS485 board sit inside, with red, yellow and green wires running to a small energy meter.',
    maxWidth: 1221,
  }),
]);

export function Mystique() {
  return (
    <ProjectPage
      kicker="Energy"
      title="Mystique"
      tags={['ESP-01', 'Modbus', 'MQTT', 'Wi-Fi']}
      sections={[
        {
          icon: BoltIcon,
          iconColor: '#ffca28',
          heading: 'Overview',
          paragraphs: [
            <>
              {'Mystique is the part of '}
              <Link to="/main-projects/superintelligenthome">SuperIntelligentHome</Link>
              {' that measures the energy used in my house. It reads the Socomec Countis E03 meter and sends the readings to the rest of the system.'}
            </>,
          ],
          figure: {
            src: FIGURES[0].src,
            alt: FIGURES[0].alt,
            caption: 'Figure 1 — Mystique energy meter reader',
          },
        },
        {
          icon: SettingsInputAntennaIcon,
          iconColor: '#00e5ff',
          heading: 'How it reads the meter',
          paragraphs: [
            'The device uses an ESP-01 with a MAX485 module. It talks to the meter over Modbus RTU, at 19200 baud, 8N1, using function code 3. It asks for new values about every 10 seconds.',
            'It then sends the readings over Wi-Fi with MQTT: power in watts, voltage in volts, current in amps, frequency in hertz, and energy in watt-hours.',
          ],
        },
        {
          icon: ViewInArIcon,
          iconColor: '#7c4dff',
          heading: '3D model',
          paragraphs: [
            'Figure 2 is a 3D model of the same module. It follows the real hardware: a clear plastic box, with the ESP-01 and the RS485 board inside.',
            'The coloured wires are the 5 V supply and the RS485 A and B lines. They run from the box to the energy meter.',
          ],
          figure: {
            src: FIGURES[1].src,
            alt: FIGURES[1].alt,
            caption: 'Figure 2 — 3D model of Mystique',
            wide: true,
          },
        },
      ]}
    />
  );
}

Mystique.displayName = 'Mystique';
