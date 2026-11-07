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
                        }}
                    >
                        The purpose of this project is to use Industry 4.0 technologies to optimize energy
                        consumption in HVAC (Heating, Ventilation, and Air Conditioning) systems. The goal is
                        to improve the construction process of building HVAC panels, as shown in Figure 1, making
                        them more energy-efficient and easier to maintain or repair.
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
                        A prototype HVAC panel energy management system was developed; its block diagram is
                        shown in Figure 2. The system comprises one or more Remote Modules, based on the ESP32-S2
                        microcontroller, and a Central Unit consisting of a Raspberry Pi equipped with a 7-inch
                        touchscreen.
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                        <WifiIcon sx={{ color: '#7c4dff', fontSize: 20, mt: 0.3 }} />
                        <Typography sx={{ color: '#8ba3b8', lineHeight: 1.85, textAlign: 'justify' }}>
                            The Central Unit communicates with the Remote Modules via Wi-Fi. Additionally, the
                            energy meter transmits data to the Central Unit through a Modbus RTU connection.
                        </Typography>
                    </Box>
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
