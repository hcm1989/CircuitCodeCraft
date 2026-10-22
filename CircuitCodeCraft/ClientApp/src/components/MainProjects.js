import React, { useState } from 'react';
import { Box, Drawer, List, ListItemButton, ListItemIcon, ListItemText, Typography, Collapse, IconButton } from '@mui/material';
import Divider from '@mui/material/Divider';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import ArrowLeft from '@mui/icons-material/ArrowLeft';
import ArrowRight from '@mui/icons-material/ArrowRight';
import { ElectricBolt, Computer, Code } from '@mui/icons-material';
import { Link as RouterLink, Outlet, useLocation } from 'react-router-dom';
import { NavbarBrand } from 'reactstrap';
import { projects, sections } from '../content/loadProjects';
import './MainProjects.css';

export { MainProjectsWithNavigate as MainProjects };

const fullDrawerWidth = 240;
const miniDrawerWidth = 60;

const sectionIcons = {
  electrical: ElectricBolt,
  computer: Computer,
  software: Code,
};

function MainProjectsWithNavigate() {
  const location = useLocation();
  const activeProject = projects.find((project) => project.path === location.pathname);
  const [openReports, setOpenReports] = useState(activeProject?.section === 'computer');
  const [isDrawerMinimized, setIsDrawerMinimized] = useState(false);

  const toggleDrawer = () => {
    setIsDrawerMinimized(!isDrawerMinimized);
  };

  const computerProjects = projects.filter((project) => project.section === 'computer');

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
        <Box component="nav" aria-label="Projects">
        <Box sx={{ p: 1, display: 'flex', alignItems: 'center', justifyContent: isDrawerMinimized ? 'center' : 'space-between' }}>
          <NavbarBrand tag={RouterLink} to="/" className="custom-navbar-brand">
            <img
              src="/circuitCodeCraft.ico"
              alt="Circuit Code Craft"
              style={{ width: 33, height: 28, top: 8, position: 'relative' }}
            />
          </NavbarBrand>

          <Box sx={{ position: 'fixed', bottom: 16, left: isDrawerMinimized ? miniDrawerWidth / 2 - 24 : fullDrawerWidth - 40, zIndex: 1301 }}>
            <IconButton
              onClick={toggleDrawer}
              aria-label={isDrawerMinimized ? 'Expand projects menu' : 'Collapse projects menu'}
              sx={{ color: '#ffffff' }}
            >
              {isDrawerMinimized ? <ArrowRight className="MuiSvgIcon-root" /> : <ArrowLeft className="MuiSvgIcon-root" />}
            </IconButton>
          </Box>
        </Box>
        <List component="div">
          {!isDrawerMinimized && (
            <Typography component="p" sx={{ px: 2, pt: 2, fontSize: 12, color: '#90caf9' }}>
              Projects
            </Typography>
          )}
          {sections.map((section) => (
            <SectionRows
              key={section.id}
              section={section}
              minimized={isDrawerMinimized}
              pathname={location.pathname}
              computerProjects={computerProjects}
              openReports={openReports}
              onToggleReports={() => setOpenReports(!openReports)}
            />
          ))}
        </List>
        </Box>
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

function SectionRows({ section, minimized, pathname, computerProjects, openReports, onToggleReports }) {
  const Icon = sectionIcons[section.id];
  const selected = section.path != null && pathname === section.path;

  if (section.id === 'computer') {
    return (
      <>
        <ListItemButton
          onClick={onToggleReports}
          aria-expanded={openReports}
          className="menu-item"
          sx={{ mx: minimized ? 0 : 1, justifyContent: minimized ? 'center' : 'flex-start' }}
        >
          <ListItemIcon sx={{ minWidth: minimized ? 'auto' : '30px', display: 'flex', justifyContent: 'center' }}>
            <Icon className="MuiSvgIcon-root" sx={{ color: '#29b6f6' }} />
          </ListItemIcon>
          {!minimized && <ListItemText primary={section.title} />}
          {!minimized && (openReports ? <ExpandLess sx={{ color: '#ffffff' }} /> : <ExpandMore sx={{ color: '#ffffff' }} />)}
        </ListItemButton>
        {!minimized && (
          <Collapse in={openReports} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <Divider sx={{ mx: 2, my: 0.5, backgroundColor: '#ffffff', width: '2px', height: '100%', position: 'absolute', left: '20px' }} />
              {computerProjects.map((project) => (
                <ListItemButton
                  key={project.slug}
                  className="submenu-item"
                  sx={{ pl: 1, mx: 6 }}
                  component={RouterLink}
                  to={project.path}
                  selected={pathname === project.path || (pathname === '/main-projects' && project.defaultPanel)}
                >
                  <ListItemText primary={project.title} />
                </ListItemButton>
              ))}
            </List>
          </Collapse>
        )}
      </>
    );
  }

  return (
    <ListItemButton
      selected={selected}
      component={RouterLink}
      to={section.path}
      className="menu-item"
      sx={{ mx: minimized ? 0 : 1, justifyContent: minimized ? 'center' : 'flex-start' }}
    >
      <ListItemIcon sx={{ minWidth: minimized ? 'auto' : '30px', display: 'flex', justifyContent: 'center' }}>
        <Icon className="MuiSvgIcon-root" sx={{ color: section.id === 'electrical' ? '#ffca28' : '#66bb6a' }} />
      </ListItemIcon>
      {!minimized && <ListItemText primary={section.title} />}
    </ListItemButton>
  );
}
