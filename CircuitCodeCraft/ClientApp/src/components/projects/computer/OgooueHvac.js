import React, { Component } from 'react';
import { Box, Container, Link, Typography, Chip, Stack } from '@mui/material';
import BoltIcon from '@mui/icons-material/Bolt';
import MemoryIcon from '@mui/icons-material/Memory';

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
    <figure
      className="figure"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        marginBottom: '2rem',
      }}
    >
      <img
        src={src}
        alt={alt}
        className="figure-img img-fluid rounded"
        style={{ width: '100%', maxWidth: src.endsWith('mgert-logo.png') ? 280 : 700, height: 'auto' }}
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
          py: { xs: 3, md: 5 },
          color: '#e8f4ff',
          minHeight: '80vh',
        }}
      >
        <Box
          className="glass-panel"
          sx={{
            px: { xs: 2.5, md: 4 },
            py: { xs: 3, md: 4 },
            mb: 4,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              top: 12,
              left: 12,
              width: 22,
              height: 22,
              borderTop: '2px solid #00e5ff',
              borderLeft: '2px solid #00e5ff',
              opacity: 0.6,
            }}
          />

          <Typography
            variant="overline"
            sx={{
              fontFamily: '"Orbitron", sans-serif',
              letterSpacing: '0.2em',
              color: '#00e5ff',
              display: 'block',
              mb: 1,
            }}
          >
            Computer Engineering · IoT
          </Typography>

          <Typography
            component="h1"
            className="tech-title gradient-text"
            sx={{
              fontSize: { xs: '1.35rem', md: '1.85rem' },
              fontWeight: 700,
              mb: 2,
              lineHeight: 1.3,
            }}
          >
            Energy Management System for HVAC
          </Typography>

          {this.props.source ? (
            <Link href={this.props.source} target="_blank" rel="noopener noreferrer" sx={{ color: '#00e5ff' }}>
              Source code on GitHub
            </Link>
          ) : null}

          <Stack direction="row" flexWrap="wrap" gap={1} sx={{ mb: 0, mt: this.props.source ? 2 : 0 }}>
            {['ESP32-S2', 'Raspberry Pi', 'Modbus RTU', 'Wi-Fi', 'Industry 4.0'].map((tag) => (
              <Chip
                key={tag}
                label={tag}
                size="small"
                sx={{
                  fontFamily: '"Orbitron", sans-serif',
                  fontSize: '0.6rem',
                  letterSpacing: '0.06em',
                  color: '#00e5ff',
                  border: '1px solid rgba(0,229,255,0.3)',
                  background: 'rgba(0,229,255,0.06)',
                }}
              />
            ))}
          </Stack>
        </Box>

        <Box className="tech-card" sx={{ mb: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <BoltIcon sx={{ color: '#ffca28', fontSize: 22 }} />
            <Typography
              className="tech-title"
              sx={{ fontSize: '0.9rem', letterSpacing: '0.08em', color: '#e8f4ff' }}
            >
              Overview
            </Typography>
          </Box>
          <Typography
            variant="body1"
            sx={{
              color: '#8ba3b8',
              lineHeight: 1.85,
              textAlign: 'justify',
            }}
          >
            For my master's dissertation in Electrical and Computer Engineering at ESTSetúbal (IPS) in 2022, I designed and built a smart HVAC electrical panel prototype for remote energy management. An ESP32-S2 remote module reads the panel's sensors and drives the contactors. A Raspberry Pi central unit with a touch screen reads a three-phase energy meter over RS485 Modbus and talks to the module over Wi-Fi with MQTT. I wrote a Django web application for monitoring, schedules, temperature control and automatic load shedding.
          </Typography>
        </Box>

        <Figure src={hero.src} alt={hero.alt} title={hero.title} />

        <Box className="tech-card" sx={{ mb: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <MemoryIcon sx={{ color: '#00e5ff', fontSize: 22 }} />
            <Typography
              className="tech-title"
              sx={{ fontSize: '0.9rem', letterSpacing: '0.08em', color: '#e8f4ff' }}
            >
              Architecture
            </Typography>
          </Box>
          <Typography
            variant="body1"
            sx={{
              color: '#8ba3b8',
              lineHeight: 1.85,
              textAlign: 'justify',
              mb: 2,
            }}
          >
            Traditional HVAC panels are controlled locally with selector switches, LED boards and time relays, so even a small change needs a visit to the panel. For my master's dissertation at ESTSetúbal (IPS), I designed and built a prototype that makes the panel remote and energy-aware, with support from Mgert Engenharia, the company where I work. I drew the electrical schematics and built a 400 V panel with protection, contactors, a two-speed drive for a smoke-extraction fan, and safety inputs for the fire alarm, CO sensor and emergency button. I added an ESP32-S2 remote module with isolated inputs and relay outputs, and a Raspberry Pi 4 central unit that reads a Socomec energy meter over Modbus RTU.
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: '#8ba3b8',
              lineHeight: 1.85,
              textAlign: 'justify',
            }}
          >
            The Raspberry Pi runs a Django application with Channels, Celery, Redis, RabbitMQ (MQTT) and SQLite. It shows live fan status and energy data, keeps 24 hours of history, and handles schedules, temperature setpoints with door and window interlocks, and fire-alarm priority. It also sheds load by priority when power goes over a set limit. In testing, with a 1.2 kW limit, the system switched off the lower-priority fan when the load reached 1.82 kW and restarted it when the load dropped. The system was built and tested as a prototype.
          </Typography>
        </Box>

        {rest.map((figure) => (
          <Figure key={figure.src} src={figure.src} alt={figure.alt} title={figure.title} />
        ))}
      </Container>
    );
  }
}
