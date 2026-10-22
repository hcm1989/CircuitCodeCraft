import React, { useState } from 'react';
import { Box, Drawer, List, ListItemButton, ListItemIcon, ListItemText, Typography, Collapse, IconButton } from '@mui/material';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import ArrowLeft from '@mui/icons-material/ArrowLeft';
import ArrowRight from '@mui/icons-material/ArrowRight';
import { ElectricBolt, Computer, Code } from '@mui/icons-material';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { NavbarBrand } from 'reactstrap';
import { catalog } from '../projects/catalog';
import './MainProjects.css';

export { MainProjectsWithNavigate as MainProjects };

const fullDrawerWidth = 240;
const miniDrawerWidth = 60;
const showEmptyDisciplines = true;

const ICONS = {
  electrical: ElectricBolt,
  computer: Computer,
  software: Code,
};

const ICON_COLOR = {
  electrical: '#ffca28',
  computer: '#29b6f6',
  software: '#66bb6a',
};

function MainProjectsWithNavigate() {
  const location = useLocation();
  const [isDrawerMinimized, setIsDrawerMinimized] = useState(false);
  const [manualOpen, setManualOpen] = useState({});
  const sections = catalog.sections().filter((section) =>
    showEmptyDisciplines || section.projects.length > 0
  );

  const toggleDrawer = () => {
    setIsDrawerMinimized(!isDrawerMinimized);
  };

  const sectionIsOpen = (section) => {
    if (Object.prototype.hasOwnProperty.call(manualOpen, section.id)) {
      return manualOpen[section.id];
    }
    return section.projects.some((project) => project.href === location.pathname);
  };

  const toggleSection = (section) => {
    setManualOpen((current) => ({
      ...current,
      [section.id]: !sectionIsOpen(section),
    }));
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
              style={{ width: 33, height: 28, top: 8, position: 'relative' }}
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
          {sections.map((section) => {
            const Icon = ICONS[section.id];
            const open = sectionIsOpen(section);
            return (
              <React.Fragment key={section.id}>
                <ListItemButton
                  onClick={() => toggleSection(section)}
                  className="menu-item"
                  sx={{ mx: isDrawerMinimized ? 0 : 1, justifyContent: isDrawerMinimized ? 'center' : 'flex-start' }}
                >
                  <ListItemIcon sx={{ minWidth: isDrawerMinimized ? 'auto' : '30px', display: 'flex', justifyContent: 'center' }}>
                    {Icon ? <Icon className="MuiSvgIcon-root" sx={{ color: ICON_COLOR[section.id] }} /> : null}
                  </ListItemIcon>
                  {!isDrawerMinimized && <ListItemText primary={section.title} />}
                  {!isDrawerMinimized && section.projects.length > 0 && (open ? <ExpandLess sx={{ color: '#ffffff' }} /> : <ExpandMore sx={{ color: '#ffffff' }} />)}
                </ListItemButton>
                {!isDrawerMinimized && section.projects.length > 0 && (
                  <Collapse in={open} timeout="auto" unmountOnExit>
                    <List component="div" disablePadding>
                      {section.projects.map((project) => (
                        <ListItemButton
                          key={project.slug}
                          className="submenu-item"
                          sx={{ pl: 1, mx: 6 }}
                          component={Link}
                          to={project.href}
                          selected={location.pathname === project.href}
                        >
                          <ListItemText primary={project.title} />
                        </ListItemButton>
                      ))}
                    </List>
                  </Collapse>
                )}
              </React.Fragment>
            );
          })}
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
        <Outlet />
      </Box>
    </Box>
  );
}
