import React, {Component} from "react";
import {Box, Container, Typography} from '@mui/material';

export class OgooueHvac extends Component{
    static displayName = OgooueHvac.name;



    render() {
        return (
            <Container
                maxWidth="lg"
                sx={{
                    py: 6,
                    backgroundColor: '#121212', // Dark background 
                    color: '#ffffff', // Default light text for readability
                    minHeight: '100vh', // Ensure full view height
                }}>
                <Box sx={{ textAlign: 'center', mb: 4 }}>
                    <Typography variant="h4" component="h2" gutterBottom
                                sx={{ fontWeight: 'bold',
                                    color: '#40c4ff'}}// Light blue accent for heading
                    >
                        Energy Management System For an HVAC!
                    </Typography>
                </Box>
                <Typography align="justify" sx={{ fontSize: '1rem', textIndent: '2em', lineHeight: 2}}>
                    The purpose of this project is to use Industry 4.0 technologies to optimize energy
                    consumption in HVAC (Heating, Ventilation, and Ar Conditioning) systems. The goal is to improve the
                    construction process of building HVAC panels, as shown in Figure 1, making them more energy-efficient 
                    and easier to maintain or repair.
                </Typography>

                <figure className="figure" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '2rem'}}>
                    <img
                        src="/images/IMG-20220508-WA0016_resized_1.jpg"
                        className="figure-img img-fluid rounded"
                        alt="Generic square placeholder with rounded corners"
                        style={{ width: 450, height: 600 }}
                    />
                    <figcaption className="figure-caption">Figure 1 - HVAC electrical panel.</figcaption>
                </figure>
                
                
                <Typography align="justify" sx={{ fontSize: '1rem', textIndent: '2em', lineHeight: 2 }}>
                    A prototype HVAC panel energy management system was developed, and it ots block diagram is shown in Figure 2.
                    The system comprises one or more Remote Modules, based on the ESP32-S2 microcontroller, and a Central Unit,
                    consisting of a Raspberry Pi equipped with a 7-inch touchscreen. The Central Unit communicates with the Remote 
                    Modules via Wi-Fi. Additionally, the energy meter transmits data to the Central Unit through a Modbus RTU connection.
                </Typography>

                <figure className="figure" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <img
                        src="/images/block_diagram.png"
                        className="figure-img img-fluid rounded"
                        alt="Generic square placeholder with rounded corners"
                        style={{ width: 700, height: 400 }}
                    />
                    <figcaption className="figure-caption">Figure 2 - Block diagram of the prototype.</figcaption>
                </figure>
            </Container>
        );
    }
}