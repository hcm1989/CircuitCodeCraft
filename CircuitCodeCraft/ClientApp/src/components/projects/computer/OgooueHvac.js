import React, { Component } from "react";
import { Box, Container, Link, Typography } from '@mui/material';

const heroTitle = "Ogooué HVAC: smart HVAC panel prototype with touch-screen control";

const figures = [
  {
    src: "/images/p023-prototype-enclosure-touchscreen-crop.png",
    alt: "Grey electrical enclosure with a touch screen in the door showing the Ogooué energy-management dashboard for the HVAC fans.",
    title: heroTitle,
  },
  {
    src: "/images/p056-system-architecture-crop.png",
    alt: "Block diagram of the Ogooué HVAC system: power and control panel, ESP32-S2 remote module and Raspberry Pi central unit linked by Wi-Fi and RS485.",
  },
  {
    src: "/images/p063-panel-interior-labelled-crop.png",
    alt: "Inside the Ogooué HVAC prototype panel, with protection devices, contactors and the drive labelled.",
  },
  {
    src: "/images/p086-central-unit-software-architecture-crop.png",
    alt: "Software architecture of the central unit: Django, Channels, Celery, Redis, SQLite and the MQTT broker connected to the ESP32 module.",
  },
  {
    src: "/images/p126-remote-module-wiring-schematic-crop.png",
    alt: "Wiring schematic of the ESP32-S2 remote module with optocoupler inputs and relay outputs.",
  },
  {
    src: "/images/mgert-logo.png",
    alt: "Mgert Engenharia logo",
  },
];

function Figure({ src, alt, title }) {
  return (
    <figure className="figure" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '2rem' }}>
      <img
        src={src}
        alt={alt}
        style={{ maxWidth: src.endsWith('mgert-logo.png') ? 280 : '100%', height: 'auto' }}
      />
      <figcaption className="figure-caption">{title || alt}</figcaption>
    </figure>
  );
}

export class OgooueHvac extends Component {
  static displayName = OgooueHvac.name;

  render() {
    const hero = figures[0];
    const rest = figures.slice(1);
    return (
      <Container
        maxWidth="lg"
        sx={{
          py: 6,
          backgroundColor: '#121212',
          color: '#ffffff',
          minHeight: '100vh',
        }}
      >
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Typography variant="h4" component="h2" gutterBottom sx={{ fontWeight: 'bold', color: '#40c4ff' }}>
            Ogooué HVAC
          </Typography>
          {this.props.source ? (
            <Link href={this.props.source} target="_blank" rel="noopener noreferrer" sx={{ color: '#40c4ff' }}>
              Source code on GitHub
            </Link>
          ) : null}
        </Box>
        <Typography variant="body1" align="justify" sx={{ textIndent: '2em', lineHeight: 2 }}>
          For my master's dissertation in Electrical and Computer Engineering at ESTSetúbal (IPS) in 2022, I designed and built a smart HVAC electrical panel prototype for remote energy management. An ESP32-S2 remote module reads the panel's sensors and drives the contactors. A Raspberry Pi central unit with a touch screen reads a three-phase energy meter over RS485 Modbus and talks to the module over Wi-Fi with MQTT. I wrote a Django web application for monitoring, schedules, temperature control and automatic load shedding.
        </Typography>
        <Figure src={hero.src} alt={hero.alt} title={hero.title} />
        <Typography variant="body1" align="justify" sx={{ textIndent: '2em', lineHeight: 2, mb: 2 }}>
          Traditional HVAC panels are controlled locally with selector switches, LED boards and time relays, so even a small change needs a visit to the panel. For my master's dissertation at ESTSetúbal (IPS), I designed and built a prototype that makes the panel remote and energy-aware, with support from Mgert Engenharia, the company where I work. I drew the electrical schematics and built a 400 V panel with protection, contactors, a two-speed drive for a smoke-extraction fan, and safety inputs for the fire alarm, CO sensor and emergency button. I added an ESP32-S2 remote module with isolated inputs and relay outputs, and a Raspberry Pi 4 central unit that reads a Socomec energy meter over Modbus RTU.
        </Typography>
        <Typography variant="body1" align="justify" sx={{ textIndent: '2em', lineHeight: 2 }}>
          The Raspberry Pi runs a Django application with Channels, Celery, Redis, RabbitMQ (MQTT) and SQLite. It shows live fan status and energy data, keeps 24 hours of history, and handles schedules, temperature setpoints with door and window interlocks, and fire-alarm priority. It also sheds load by priority when power goes over a set limit. In testing, with a 1.2 kW limit, the system switched off the lower-priority fan when the load reached 1.82 kW and restarted it when the load dropped. The system was built and tested as a prototype.
        </Typography>
        {rest.map((figure) => (
          <Figure key={figure.src} src={figure.src} alt={figure.alt} title={figure.title} />
        ))}
      </Container>
    );
  }
}
