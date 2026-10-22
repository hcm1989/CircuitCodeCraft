import React, {Component} from "react";
import {Box, Container, Typography, Link, Button} from '@mui/material';

export class OgooueHvac extends Component{
    static displayName = OgooueHvac.name;

    render() {
        return (
            <Container
                maxWidth="lg"
                sx={{
                    py: 6,
                    backgroundColor: '#121212',
                    color: '#ffffff',
                    minHeight: '100vh',
                }}>
                <Box sx={{ textAlign: 'center', mb: 4 }}>
                    <Typography variant="h4" component="h2" gutterBottom
                                sx={{ fontWeight: 'bold', color: '#40c4ff' }}>
                        Energy Management System For an HVAC
                    </Typography>
                    <Typography variant="subtitle1" sx={{ color: '#b0bec5', mb: 2 }}>
                        Master's Thesis Project — Smart Remote Control & Energy Optimization
                    </Typography>
                </Box>

                <Typography variant="body1" align="justify" sx={{ textIndent: '2em', lineHeight: 2, mb: 3 }}>
                    The purpose of this project is to use Industry 4.0 technologies to optimize energy
                    consumption in HVAC (Heating, Ventilation and Air Conditioning) systems. The goal is to improve the
                    construction process of building HVAC panels, making them more energy-efficient
                    and easier to maintain or repair remotely.
                </Typography>

                <figure className="figure" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '2rem' }}>
                    <img
                        src="/images/IMG-20220508-WA0016_resized_1.jpg"
                        className="figure-img img-fluid rounded"
                        alt="HVAC electrical panel"
                        style={{ width: 450, height: 600 }}
                    />
                    <figcaption className="figure-caption">Figure 1 - HVAC electrical panel prototype.</figcaption>
                </figure>

                <Typography variant="body1" align="justify" sx={{ textIndent: '2em', lineHeight: 2, mb: 3 }}>
                    A prototype HVAC panel energy management system was developed. The system comprises one or more Remote Modules
                    based on the ESP32-S2 microcontroller, and a Central Unit consisting of a Raspberry Pi equipped with a touchscreen.
                    The Central Unit communicates with the Remote Modules via Wi-Fi using the MQTT protocol. The energy meter
                    transmits data to the Central Unit through RS485 / Modbus RTU.
                </Typography>

                <figure className="figure" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '2rem' }}>
                    <img
                        src="/images/block_diagram.png"
                        className="figure-img img-fluid rounded"
                        alt="Block diagram of the prototype"
                        style={{ width: 700, height: 400 }}
                    />
                    <figcaption className="figure-caption">Figure 2 - Block diagram of the prototype.</figcaption>
                </figure>

                <Box sx={{ textAlign: 'center', my: 4 }}>
                    <Typography variant="h6" sx={{ mb: 2, color: '#40c4ff' }}>
                        Full Project Documentation & Repository
                    </Typography>
                    <Typography variant="body1" sx={{ mb: 2 }}>
                        Detailed architecture, technologies used (ESP32-S2, Raspberry Pi, Django, MQTT, RS485),
                        advantages over traditional solutions, and project status are available in the public GitHub repository.
                    </Typography>
                    <Button
                        variant="contained"
                        color="primary"
                        href="https://github.com/hcm1989/Smart-HVAC-Energy-Management"
                        target="_blank"
                        rel="noopener noreferrer"
                        sx={{ mt: 1 }}
                    >
                        View GitHub Repository
                    </Button>
                    <Typography variant="caption" display="block" sx={{ mt: 1, color: '#90a4ae' }}>
                        <Link href="https://github.com/hcm1989/Smart-HVAC-Energy-Management" target="_blank" rel="noopener noreferrer" color="inherit">
                            https://github.com/hcm1989/Smart-HVAC-Energy-Management
                        </Link>
                    </Typography>
                </Box>

                <Typography variant="body2" align="center" sx={{ mt: 4, color: '#78909c' }}>
                    Companies and partners interested in this technology or similar solutions are welcome to contact me.
                </Typography>
            </Container>
        );
    }
}
