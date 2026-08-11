import React, { useState, useEffect } from 'react';
import { Box, Drawer, List, ListItemButton, ListItemIcon, ListItemText, Typography, Collapse, IconButton } from '@mui/material';
import Divider from '@mui/material/Divider';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import ArrowLeft from '@mui/icons-material/ArrowLeft';
import ArrowRight from '@mui/icons-material/ArrowRight';
import MenuIcon from '@mui/icons-material/Menu';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import useMediaQuery from '@mui/material/useMediaQuery';
import { ElectricBolt, Computer, Code } from '@mui/icons-material';
import { OgooueHvac } from "./projects/computer/OgooueHvac";
import { Counter } from './Counter';
import { FetchData } from './FetchData';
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
    const [drawerOpen, setDrawerOpen] = useState(false);

    const isMobile = useMediaQuery('(max-width: 768px)');

    const handleReportsClick = () => {
        setOpenReports(!openReports);
    };

    const toggleMinimize = () => {
        setIsDrawerMinimized(!isDrawerMinimized);
        if (isDrawerMinimized) {
            setSelectedContent('counter');
        }
    };

    const handleDrawerClose = () => {
        setDrawerOpen(false);
    };

    const handleDrawerOpen = () => {
        setDrawerOpen(true);
    };

    // Close drawer on mobile when selecting a submenu item
    const handleSubmenuClick = (content) => {
        setSelectedContent(content);
        if (isMobile) {
            setDrawerOpen(false);
        }
    };

    return (
        <Box sx={{ display: 'flex', height: '100vh', backgroundColor: '#121212', color: '#ffffff' }}>
            <Drawer
                variant={isMobile ? 'temporary' : 'permanent'}
                open={isMobile ? drawerOpen : true}
                onClose={isMobile ? handleDrawerClose : undefined}
                sx={{
                    width: isMobile ? fullDrawerWidth : (isDrawerMinimized ? miniDrawerWidth : fullDrawerWidth),
                    flexShrink: 0,
                    '& .MuiDrawer-paper': {
                        width: isMobile ? fullDrawerWidth : (isDrawerMinimized ? miniDrawerWidth : fullDrawerWidth),
                        boxSizing: 'border-box',
                        backgroundColor: '#121212',
                        color: '#ffffff',
                        transition: 'width 0.3s ease',
                    },
                }}
            >
                <Box sx={{ p: 1, display: 'flex', alignItems: 'center', justifyContent: isDrawerMinimized ? 'center' : 'flex-start' }}>
                    {!isMobile && (
                        <NavbarBrand tag={Link} to="/" className="custom-navbar-brand">
                            <img
                                src="/circuitCodeCraft.ico"
                                alt="Circuit Code Craft"
                                style={{ width: 33, height: 28, top: 8, position: 'relative' }}
                            />
                        </NavbarBrand>
                    )}
                </Box>
                <List>
                    {!isDrawerMinimized && (
                        <Typography sx={{ px: 2, pt: 2, fontSize: 12, color: '#90caf9' }}>
                            Projects
                        </Typography>
                    )}
                    <ListItemButton
                        selected={selectedContent === 'electrical'}
                        onClick={() => handleSubmenuClick('electrical')}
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
                                    onClick={() => handleSubmenuClick('ogooueHvac')}
                                    selected={selectedContent === 'ogooueHvac'}
                                >
                                    <ListItemText primary="Ogooué HVAC" />
                                </ListItemButton>
                                <ListItemButton
                                    className="submenu-item"
                                    sx={{ pl: 1, mx: 6 }}
                                    onClick={() => handleSubmenuClick('counter')}
                                    selected={selectedContent === 'counter'}
                                >
                                    <ListItemText primary="Traffic" />
                                </ListItemButton>
                                <ListItemButton
                                    className="submenu-item"
                                    sx={{ pl: 1, mx: 6 }}
                                    onClick={() => handleSubmenuClick('fetchData')}
                                    selected={selectedContent === 'fetchData'}
                                >
                                    <ListItemText primary="Smart Home" />
                                </ListItemButton>
                            </List>
                        </Collapse>
                    )}
                    <ListItemButton
                        onClick={() => handleSubmenuClick('software')}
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
                <Box sx={{ position: 'fixed', bottom: 16, left: isDrawerMinimized ? miniDrawerWidth / 2 - 24 : fullDrawerWidth - 40, zIndex: 1301 }}>
                    <IconButton
                        onClick={isMobile ? handleDrawerClose : toggleMinimize}
                        sx={{ color: '#ffffff' }}
                    >
                        {isMobile || isDrawerMinimized ? <ArrowRight className="MuiSvgIcon-root" /> : <ArrowLeft className="MuiSvgIcon-root" />}
                    </IconButton>
                </Box>
            </Drawer>

            {!isMobile && (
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
            )}

            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: 3,
                    backgroundColor: '#121212',
                    color: '#ffffff',
                }}
            >
                {isMobile && (
                    <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, backgroundColor: '#121212' }}>
                        <Toolbar>
                            <IconButton edge="start" color="inherit" onClick={handleDrawerOpen} sx={{ mr: 2 }}>
                                <MenuIcon />
                            </IconButton>
                            <NavbarBrand tag={Link} to="/" className="custom-navbar-brand">
                                <img
                                    src="/circuitCodeCraft.ico"
                                    alt="Circuit Code Craft"
                                    style={{ width: 33, height: 28, position: 'relative', top: 0 }}
                                />
                            </NavbarBrand>
                        </Toolbar>
                    </AppBar>
                )}
                {isMobile && <Toolbar />}
                {selectedContent === 'ogooueHvac' && <OgooueHvac />}
                {selectedContent === 'counter' && <Counter />}
                {selectedContent === 'fetchData' && <FetchData />}
                {selectedContent === 'electrical' && <Typography>Electrical Content</Typography>}
                {selectedContent === 'software' && <Typography>Software Content</Typography>}
            </Box>
        </Box>
    );
}