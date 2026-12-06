import React, { useState } from 'react';
import { Box, Drawer, IconButton } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import useMediaQuery from '@mui/material/useMediaQuery';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { catalog } from '../projects/catalog';
import { publicSrc } from '../publicSrc';
import './MainProjects.css';

export { MainProjectsWithNavigate as MainProjects };

const DRAWER_WIDTH = 280;
const HOME_SLUG = 'superintelligenthome';
const CHILD_SLUGS = ['sabretooth', 'mystique', 'sentinel'];

function ProjectLink({ project, pathname, onNavigate }) {
  const current = pathname === project.href;
  return (
    <Link
      to={project.href}
      className={current ? 'project-link is-current' : 'project-link'}
      aria-current={current ? 'page' : undefined}
      onClick={onNavigate}
    >
      {project.title}
    </Link>
  );
}

function ProjectNav({ projects, pathname, onNavigate }) {
  const bySlug = Object.fromEntries(projects.map((project) => [project.slug, project]));
  const home = bySlug[HOME_SLUG];
  const children = CHILD_SLUGS.map((slug) => bySlug[slug]).filter(Boolean);
  const rest = projects.filter(
    (project) => project.slug !== HOME_SLUG && !CHILD_SLUGS.includes(project.slug),
  );
  const childCurrent = children.some((project) => project.href === pathname);

  return (
    <nav className="project-nav" aria-label="Projects">
      <Link to="/" className="project-nav-home" onClick={onNavigate}>
        <img src={publicSrc('/circuitCodeCraft.ico')} alt="" width="33" height="28" />
        <span>Home</span>
      </Link>

      <p className="project-nav-kicker">Projects</p>

      <ul className="project-list">
        {home ? (
          <li className={childCurrent ? 'project-branch is-open' : 'project-branch'}>
            <ProjectLink project={home} pathname={pathname} onNavigate={onNavigate} />
            <ul className="project-sublist">
              {children.map((project) => (
                <li key={project.slug}>
                  <ProjectLink project={project} pathname={pathname} onNavigate={onNavigate} />
                </li>
              ))}
            </ul>
          </li>
        ) : null}
        {rest.map((project) => (
          <li key={project.slug}>
            <ProjectLink project={project} pathname={pathname} onNavigate={onNavigate} />
          </li>
        ))}
      </ul>
    </nav>
  );
}

function MainProjectsWithNavigate() {
  const location = useLocation();
  const projects = catalog.sections().flatMap((section) => section.projects);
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
          projects={projects}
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
                <img src={publicSrc('/circuitCodeCraft.ico')} alt="" width="33" height="28" />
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
