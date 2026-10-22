import React, { Component } from 'react';
import Avatar from '@mui/material/Avatar';
import { Container, Typography, Box, List, ListItem, ListItemIcon, ListItemText, Button, Divider } from '@mui/material';
import { ElectricBolt, Computer, Code, IntegrationInstructions, AutoFixHigh, Explore } from '@mui/icons-material';

export class Home extends Component {
    static displayName = Home.name;

    render() {
        return (
            <Container
                maxWidth="lg"
                sx={{
                    py: 6,
                    backgroundColor: '#121212', // Dark background 
                    color: '#ffffff', // Default light text for readability
                    minHeight: '100vh', // Ensure full view height
                }}
            >
                <Box sx={{ textAlign: 'center', mb: 4 }}>
                    <Typography
                        variant="h3"
                        component="h1"
                        gutterBottom
                        sx={{
                            fontWeight: 'bold',
                            color: '#40c4ff' // Light blue accent for heading
                        }}
                    >
                        Welcome to Hélder Mateus's Fusion of Engineering and Technology!
                    </Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'center', my: 2 }}>
                        <Avatar
                            alt="Hélder Mateus"
                            src="/images/IMG_20250718_100917_resized_1.jpg"
                            sx={{
                                width: 200,
                                height: 200,
                                transition: 'transform 0.3s ease-in-out',
                                '&:hover': {
                                    transform: 'scale(1.2)',
                                }
                            }}
                        />
                    </Box>
                    <Typography
                        variant="h6"
                        component="p"
                        color="text.secondary"
                        sx={{
                            color: '#b0bec5',
                            maxWidth: 600,
                            mx: 'auto'
                        }}
                    >
                        I'm Hélder Mateus, an engineer passionate about blending electrical, computer, and software technologies to create innovative solutions.
                    </Typography>
                </Box>

                {/* Rest of your code remains unchanged */}
                <Box sx={{ mb: 6 }}>
                    <Typography
                        variant="h5"
                        component="h2"
                        gutterBottom
                        sx={{ fontWeight: 'medium', color: '#ffffff' }}
                    >
                        My Expertise
                    </Typography>
                    <Divider sx={{ mb: 2, backgroundColor: '#424242' }} />
                    <List>
                        <ListItem>
                            <ListItemIcon>
                                <ElectricBolt sx={{ color: '#ffca28' }} />
                            </ListItemIcon>
                            <ListItemText
                                primary={<Typography variant="subtitle1" component="p" sx={{ fontWeight: 'bold', color: '#ffffff' }}>Electrical Engineering</Typography>}
                                secondary={
                                    <Typography sx={{ color: '#b0bec5' }}>
                                        From designing circuits to optimizing power systems, I tackle challenges to ensure efficiency and reliability in every project.
                                    </Typography>}
                            />
                        </ListItem>
                        <ListItem>
                            <ListItemIcon>
                                <Computer sx={{ color: '#29b6f6' }} />
                            </ListItemIcon>
                            <ListItemText
                                primary={<Typography variant="subtitle1" component="p" sx={{ fontWeight: 'bold', color: '#ffffff' }}>Computer Engineering</Typography>}
                                secondary={
                                    <Typography sx={{ color: '#b0bec5' }}>
                                        I focus on hardware design, embedded systems, and seamless hardware-software integration.
                                    </Typography>}
                            />
                        </ListItem>
                        <ListItem>
                            <ListItemIcon>
                                <Code sx={{ color: '#66bb6a' }} />
                            </ListItemIcon>
                            <ListItemText
                                primary={<Typography variant="subtitle1" component="p" sx={{ fontWeight: 'bold', color: '#ffffff' }}>Software Development</Typography>}
                                secondary={
                                    <Typography sx={{ color: '#b0bec5' }}>
                                        I build intuitive, high-performance software that supports the hardware I design.
                                    </Typography>}
                            />
                        </ListItem>
                    </List>
                </Box>

                <Box sx={{ mb: 6 }}>
                    <Typography
                        variant="h5"
                        component="h2"
                        gutterBottom
                        sx={{ fontWeight: 'medium', color: '#ffffff' }}
                    >
                        My Portfolio
                    </Typography>
                    <Divider sx={{ mb: 2, backgroundColor: '#424242' }} />
                    <List>
                        <ListItem>
                            <ListItemIcon>
                                <IntegrationInstructions sx={{ color: '#ec407a' }} />
                            </ListItemIcon>
                            <ListItemText
                                primary={<Typography variant="subtitle1" component="p" sx={{ fontWeight: 'bold', color: '#ffffff'}}>Integrated Systems</Typography>}
                                secondary={
                                    <Typography sx={{ color: '#b0bec5' }}>
                                        Projects where hardware and software collaborate to solve real-world problems.
                                    </Typography>}
                            />
                        </ListItem>
                        <ListItem>
                            <ListItemIcon>
                                <AutoFixHigh sx={{ color: '#7e57c2' }} />
                            </ListItemIcon>
                            <ListItemText
                                primary={<Typography variant="subtitle1" component="p" sx={{ fontWeight: 'bold', color: '#ffffff'}}>Automation and Control</Typography>}
                                secondary={
                                    <Typography sx={{ color: '#b0bec5' }}>
                                        Designing smarter, responsive, and user-friendly systems.
                                    </Typography>}
                            />
                        </ListItem>
                        <ListItem>
                            <ListItemIcon>
                                <Explore sx={{ color: '#78909c' }} />
                            </ListItemIcon>
                            <ListItemText
                                primary={<Typography variant="subtitle1" component="p" sx={{ fontWeight: 'bold', color: '#ffffff' }}>Innovation at the Edge</Typography>}
                                secondary={
                                    <Typography sx={{ color: '#b0bec5' }}>
                                        Exploring new possibilities where electronics, computing, and software meet.
                                    </Typography>}
                            />
                        </ListItem>
                    </List>
                </Box>

                <Box sx={{ textAlign: 'center' }}>
                    <Typography
                        variant="body1"
                        sx={{ mb: 3, maxWidth: 700, mx: 'auto', color: '#b0bec5' }}
                    >
                        I believe in sharing knowledge through project logs, insights, and tutorials. Explore my work, learn from my experiences, or reach out if you share my passion for interdisciplinary projects.
                    </Typography>
                    <Button
                        variant="contained"
                        size="large"
                        sx={{ mt: 2, px: 4, backgroundColor: '#40c4ff', '&:hover': { backgroundColor: '#0288d1'} }}
                        onClick={() => window.location.href = '/contact'}
                    >
                        Get in Touch
                    </Button>
                </Box>
            </Container>
        );
    }
}