import React, { useState } from 'react';
import { Box, Drawer, List, ListItemButton, ListItemIcon, ListItemText, Typography, Collapse, IconButton } from '@mui/material';
import Divider from '@mui/material/Divider';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import ArrowLeft from '@mui/icons-material/ArrowLeft'; // Added for left arrow
import ArrowRight from '@mui/icons-material/ArrowRight'; // Added for right arrow
import { ElectricBolt, Computer, Code } from '@mui/icons-material';
import {OgooueHvac} from "./projects/cumputer/OgooueHvac";
import { Counter } from './Counter';
import { FetchData } from './FetchData.css';
import { Link } from 'react-router-dom';
import { NavbarBrand } from 'reactstrap';
import './MainProjects.css';


export { MainProjectsWithNavigate as MainProjects };

const fullDrawerWidth = 240;
const miniDrawerWidth = 60;

function MainProjectsWithNavigate(props) {
    const [openReports, setOpenReports] = useState(false);
    const [selectedContent, setSelectedContent] = useState('counter');
    const [isDrawerMinimized, setIsDrawerMinimized] = useState(false);

    const handleReportsClick = () => {
        setOpenReports(!openReports);
    };

    const toggleDrawer = () => {
        setIsDrawerMinimized(!isDrawerMinimized);
        if (isDrawerMinimized) {
            setSelectedContent('counter'); // Reset to default content when expanding
        }
    };

    return (
        <Box sx={{ display: 'flex', height: '100vh', backgroundColor: '#121212', color: '#ffffff' }}>
            <Drawer
                variant="permanent"
                sx={{
                    width: isDrawerMinimized ? miniDrawerWidth : fullDrawerWidth,
                    flexShrink: 0,
                    '& .MuiDrawer-paper': {
                        width: isDrawerMinimized ? miniDrawerWidth : fullDrawerWidth,
                        boxSizing: 'border-box',
                        backgroundColor: '#121212',
                        color: '#ffffff',
                        transition: 'width 0.3s ease',
                    },
                }}
            >
                <Box sx={{ p: 1, display: 'flex', alignItems: 'center', justifyContent: isDrawerMinimized ? 'center' : 'space-between' }}>
                        <NavbarBrand tag={Link} to="/" className="custom-navbar-brand">
                            <img
                                src="/circuitCodeCraft.ico"
                                alt="Circuit Code Craft"
                                style={{ width: 33, height: 28, top: 8, position: 'relative'}}
                            />
                        </NavbarBrand>
                    
                   <Box sx={{ position: 'fixed', bottom: 16, left: isDrawerMinimized ? miniDrawerWidth / 2 - 24 : fullDrawerWidth - 40, zIndex: 1301 }}>
                       <IconButton onClick={toggleDrawer} sx={{ color: '#ffffff' }}>
                           {isDrawerMinimized ? <ArrowRight className="MuiSvgIcon-root" /> : <ArrowLeft className="MuiSvgIcon-root" />}
                       </IconButton>
                   </Box>
                </Box>
                <List>
                    {!isDrawerMinimized && (
                        <Typography sx={{ px: 2, pt: 2, fontSize: 12, color: '#90caf9' }}>
                            Projects
                        </Typography>
                    )}
                    <ListItemButton
                        selected={selectedContent === 'electrical'}
                        onClick={() => setSelectedContent('electrical')}
                        className="menu-item"
                        sx={{ mx: isDrawerMinimized ? 0 : 1, justifyContent: isDrawerMinimized ? 'center' : 'flex-start' }}
                    >
                        <ListItemIcon sx={{ minWidth: isDrawerMinimized ? 'auto' : '30px', display: 'flex', justifyContent: 'center' }}>
                            <ElectricBolt className="MuiSvgIcon-root" sx={{ color: '#ffca28' }} />
                        </ListItemIcon>
                        {!isDrawerMinimized && <ListItemText primary="Electrical" />}
                    </ListItemButton>
                    <ListItemButton
                        onClick={handleReportsClick}
                        className="menu-item"
                        sx={{ mx: isDrawerMinimized ? 0 : 1, justifyContent: isDrawerMinimized ? 'center' : 'flex-start' }}
                    >
                        <ListItemIcon sx={{ minWidth: isDrawerMinimized ? 'auto' : '30px', display: 'flex', justifyContent: 'center' }}>
                            <Computer className="MuiSvgIcon-root" sx={{ color: '#29b6f6' }} />
                        </ListItemIcon>
                        {!isDrawerMinimized && <ListItemText primary="Computer" />}
                        {!isDrawerMinimized && (openReports ? <ExpandLess sx={{ color: '#ffffff' }} /> : <ExpandMore sx={{ color: '#ffffff' }} />)}
                    </ListItemButton>
                    {!isDrawerMinimized && (
                        <Collapse in={openReports} timeout="auto" unmountOnExit>
                            <List component="div" disablePadding>
                                <Divider sx={{ mx: 2, my: 0.5, backgroundColor: '#ffffff', width: '2px', height: '100%', position: 'absolute', left: '20px' }} />
                                <ListItemButton
                                    className="submenu-item"
                                    sx={{ pl: 1, mx: 6 }}
                                    onClick={() => setSelectedContent('ogooueHvac')}
                                    selected={selectedContent === 'ogooueHvac'}
                                >
                                    <ListItemText primary="Ogooué HVAC" />
                                </ListItemButton>
                                <ListItemButton
                                    className="submenu-item"
                                    sx={{ pl: 1, mx: 6 }}
                                    onClick={() => setSelectedContent('counter')}
                                    selected={selectedContent === 'counter'}
                                >
                                    <ListItemText primary="Traffic" />
                                </ListItemButton>
                                <ListItemButton
                                    className="submenu-item"
                                    sx={{ pl: 1, mx: 6 }}
                                    onClick={() => setSelectedContent('fetchData')}
                                    selected={selectedContent === 'fetchData'}
                                >
                                    <ListItemText primary="Smart Home" />
                                </ListItemButton>
                            </List>
                        </Collapse>
                    )}
                    <ListItemButton
                        onClick={() => setSelectedContent('software')}
                        selected={selectedContent === 'software'}
                        className="menu-item"
                        sx={{ mx: isDrawerMinimized ? 0 : 1, justifyContent: isDrawerMinimized ? 'center' : 'flex-start' }}
                    >
                        <ListItemIcon sx={{ minWidth: isDrawerMinimized ? 'auto' : '30px', display: 'flex', justifyContent: 'center' }}>
                            <Code className="MuiSvgIcon-root" sx={{ color: '#66bb6a' }} />
                        </ListItemIcon>
                        {!isDrawerMinimized && <ListItemText primary="Software" />}
                    </ListItemButton>
                </List>
            </Drawer>

            <Box
                sx={{
                    width: '1px',   
                    backgroundColor: '#8e8c8c',
                    height: '100%',
                    position: 'fixed',
                    left: isDrawerMinimized ? miniDrawerWidth : fullDrawerWidth,
                    top: 0,
                    zIndex: 1,
                    alignSelf: 'stretch',
                }}
            />

            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: 3,
                    backgroundColor: '#121212',
                    color: '#ffffff',
                }}
            >
                {selectedContent === 'ogooueHvac' && <OgooueHvac />}
                {selectedContent === 'counter' && <Counter />}
                {selectedContent === 'fetchData' && <FetchData />}
                {selectedContent === 'electrical' && <Typography>Electrical Content</Typography>}
                {selectedContent === 'software' && <Typography>Software Content</Typography>}
            </Box>
        </Box>
    );
}