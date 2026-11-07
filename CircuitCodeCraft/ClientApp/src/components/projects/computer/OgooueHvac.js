import React, { Component } from 'react';
import { Box, Container, Typography, Chip, Stack } from '@mui/material';
import MemoryIcon from '@mui/icons-material/Memory';
import WifiIcon from '@mui/icons-material/Wifi';
import BoltIcon from '@mui/icons-material/Bolt';

export class OgooueHvac extends Component {
    static displayName = OgooueHvac.name;

    render() {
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

                    <Stack direction="row" flexWrap="wrap" gap={1} sx={{ mb: 0 }}>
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
                            mb: 2,
                        }}
                    >
                        For my master's dissertation in Electrical and Computer Engineering at ESTSetúbal (IPS)
                        in 2022, I designed and built this system myself, with support from Mgert Engenharia.
                        It stayed a prototype. I used Industry 4.0 technologies to optimize energy use in HVAC
                        (Heating, Ventilation, and Air Conditioning) systems, and to improve how HVAC panels are
                        built, as shown in Figure 1, so they are more energy-efficient and easier to maintain or
                        repair.
                    </Typography>
                    <Typography
                        variant="body1"
                        sx={{
                            color: '#8ba3b8',
                            lineHeight: 1.85,
                            textAlign: 'justify',
                        }}
                    >
                        Traditional HVAC panels are controlled locally with selector switches, LED boards and
                        time relays, so even a small change needs a visit to the panel. I drew the electrical
                        schematics and built a 400 V panel with protection, contactors, a two-speed drive for a
                        smoke-extraction fan, and safety inputs for the fire alarm, the CO sensor and the
                        emergency button.
                    </Typography>
                </Box>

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
                        src="/images/p063-panel-interior-labelled-crop.png"
                        className="figure-img img-fluid rounded"
                        alt="HVAC electrical panel"
                        style={{ width: '100%', maxWidth: 450 }}
                    />
                    <figcaption className="figure-caption">Figure 1 — HVAC electrical panel</figcaption>
                </figure>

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
                        The block diagram is shown in Figure 2. I used one or more remote modules based on the
                        ESP32-S2, with isolated inputs and relay outputs. The central unit is a Raspberry Pi 4
                        with a 7-inch touch screen.
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, mb: 2 }}>
                        <WifiIcon sx={{ color: '#7c4dff', fontSize: 20, mt: 0.3 }} />
                        <Typography sx={{ color: '#8ba3b8', lineHeight: 1.85, textAlign: 'justify' }}>
                            The central unit talks to the remote modules over Wi-Fi with MQTT. It also reads a
                            Socomec three-phase energy meter over Modbus RTU.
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
                        The Raspberry Pi runs a Django application with Channels, Celery, Redis, RabbitMQ (MQTT)
                        and SQLite. It shows live fan status and energy data, keeps 24 hours of history, and
                        handles schedules, temperature setpoints with door and window interlocks, and fire-alarm
                        priority. It sheds load by priority.
                    </Typography>
                    <Typography
                        variant="body1"
                        sx={{
                            color: '#8ba3b8',
                            lineHeight: 1.85,
                            textAlign: 'justify',
                        }}
                    >
                        In a test with a 1.2 kW limit, it switched off the lower-priority fan when the load
                        reached 1.82 kW and started it again when the load dropped.
                    </Typography>
                </Box>

                <figure
                    className="figure"
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                    }}
                >
                    <img
                        src="/images/p056-system-architecture-crop.png"
                        className="figure-img img-fluid rounded"
                        alt="Block diagram of the HVAC energy management prototype"
                        style={{ width: '100%', maxWidth: 700 }}
                    />
                    <figcaption className="figure-caption">
                        Figure 2 — Block diagram of the prototype
                    </figcaption>
                </figure>
            </Container>
        );
    }
}
