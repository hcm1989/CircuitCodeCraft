import React, { useState } from 'react';
import { Box, Drawer, IconButton } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import useMediaQuery from '@mui/material/useMediaQuery';
import { ElectricBolt, Computer, Code } from '@mui/icons-material';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { catalog } from '../projects/catalog';
import './MainProjects.css';

export { MainProjectsWithNavigate as MainProjects };

const DRAWER_WIDTH = 280;

const ICONS = {
  electrical: ElectricBolt,
  computer: Computer,
  software: Code,
};

const ICON_COLOR = {
  electrical: '#ffca28',
  computer: '#00e5ff',
  software: '#00e676',
};

function ProjectNav({ sections, pathname, onNavigate }) {
  return (
    <nav className="project-nav" aria-label="Projects">
      <Link to="/" className="project-nav-home" onClick={onNavigate}>
        <img src="/circuitCodeCraft.ico" alt="" width="33" height="28" />
        <span>Home</span>
      </Link>

      <p className="project-nav-kicker">Projects</p>

      {sections.map((section) => {
        const Icon = ICONS[section.id];
        const groupCurrent = section.projects.some((project) => project.href === pathname);
        return (
          <div
            key={section.id}
            className={groupCurrent ? 'project-group is-current' : 'project-group'}
            style={{ '--accent': ICON_COLOR[section.id] }}
          >
            <div className="project-group-label">
              {Icon ? <Icon aria-hidden="true" /> : null}
              <span>{section.title}</span>
            </div>
            <ul>
              {section.projects.map((project) => {
                const current = pathname === project.href;
                return (
                  <li key={project.slug}>
                    <Link
                      to={project.href}
                      className={current ? 'project-link is-current' : 'project-link'}
                      aria-current={current ? 'page' : undefined}
                      onClick={onNavigate}
                    >
                      {project.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </nav>
  );
}

function MainProjectsWithNavigate() {
  const location = useLocation();
  const sections = catalog.sections().filter((section) => section.projects.length > 0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const isMobile = useMediaQuery('(max-width: 768px)');

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <Box
      className="projects-shell"
      sx={{ display: 'flex', minHeight: '100vh', backgroundColor: '#05070f', color: '#e8f4ff' }}
    >
      <Drawer
        variant={isMobile ? 'temporary' : 'permanent'}
        open={isMobile ? drawerOpen : true}
        onClose={isMobile ? closeDrawer : undefined}
        sx={{
          width: isMobile ? DRAWER_WIDTH : DRAWER_WIDTH,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: DRAWER_WIDTH,
            boxSizing: 'border-box',
            color: '#e8f4ff',
          },
        }}
      >
        <ProjectNav
          sections={sections}
          pathname={location.pathname}
          onNavigate={isMobile ? closeDrawer : undefined}
        />
      </Drawer>

      {!isMobile && (
        <Box className="projects-divider" sx={{ left: DRAWER_WIDTH }} />
      )}

      <Box
        component="main"
        className="projects-main"
        sx={{
          flexGrow: 1,
          p: { xs: 2, md: 3 },
          width: isMobile ? '100%' : `calc(100% - ${DRAWER_WIDTH}px)`,
        }}
      >
        {isMobile && (
          <AppBar position="fixed" className="projects-appbar" elevation={0}>
            <Toolbar>
              <IconButton
                edge="start"
                color="inherit"
                aria-label="Open projects menu"
                onClick={() => setDrawerOpen(true)}
                sx={{ mr: 1.5, color: '#00e5ff' }}
              >
                <MenuIcon />
              </IconButton>
              <Link to="/" className="project-nav-home project-nav-home-bar">
                <img src="/circuitCodeCraft.ico" alt="" width="33" height="28" />
                <span>CircuitCodeCraft</span>
              </Link>
            </Toolbar>
          </AppBar>
        )}
        {isMobile && <Toolbar />}
        <Outlet />
      </Box>
    </Box>
  );
}
