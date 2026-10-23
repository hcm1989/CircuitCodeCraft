import React, { useState } from 'react';
import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Collapse,
  IconButton,
} from '@mui/material';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import ArrowLeft from '@mui/icons-material/ArrowLeft';
import ArrowRight from '@mui/icons-material/ArrowRight';
import MenuIcon from '@mui/icons-material/Menu';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import useMediaQuery from '@mui/material/useMediaQuery';
import { ElectricBolt, Computer, Code } from '@mui/icons-material';
import { OgooueHvac } from './projects/computer/OgooueHvac';
import { Counter } from './Counter';
import { FetchData } from './FetchData';
import { Link } from 'react-router-dom';
import { NavbarBrand } from 'reactstrap';
import './MainProjects.css';

export { MainProjectsWithNavigate as MainProjects };

const fullDrawerWidth = 260;
const miniDrawerWidth = 68;

function MainProjectsWithNavigate() {
  const [openComputer, setOpenComputer] = useState(true);
  const [selectedContent, setSelectedContent] = useState('ogooueHvac');
  const [isDrawerMinimized, setIsDrawerMinimized] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const isMobile = useMediaQuery('(max-width: 768px)');
  const drawerWidth = isDrawerMinimized ? miniDrawerWidth : fullDrawerWidth;

  const handleComputerClick = () => {
    if (!isDrawerMinimized) {
      setOpenComputer(!openComputer);
    }
  };

  const toggleMinimize = () => {
    setIsDrawerMinimized(!isDrawerMinimized);
  };

  const handleDrawerClose = () => setDrawerOpen(false);
  const handleDrawerOpen = () => setDrawerOpen(true);

  const handleSubmenuClick = (content) => {
    setSelectedContent(content);
    if (isMobile) {
      setDrawerOpen(false);
    }
  };

  const renderContent = () => {
    switch (selectedContent) {
      case 'ogooueHvac':
        return <OgooueHvac />;
      case 'counter':
        return <Counter />;
      case 'fetchData':
        return <FetchData />;
      case 'electrical':
        return (
          <div className="placeholder-panel">
            <h3>Electrical</h3>
            <p>Project modules coming online soon. Check back for circuit designs and power systems.</p>
          </div>
        );
      case 'software':
        return (
          <div className="placeholder-panel">
            <h3>Software</h3>
            <p>Software project showcase is under construction. Stay tuned for apps and tools.</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <Box
      className="projects-shell"
      sx={{ display: 'flex', minHeight: '100vh', backgroundColor: '#05070f', color: '#e8f4ff' }}
    >
      <Drawer
        variant={isMobile ? 'temporary' : 'permanent'}
        open={isMobile ? drawerOpen : true}
        onClose={isMobile ? handleDrawerClose : undefined}
        className={isDrawerMinimized && !isMobile ? 'drawer-minimized' : ''}
        sx={{
          width: isMobile ? fullDrawerWidth : drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: isMobile ? fullDrawerWidth : drawerWidth,
            boxSizing: 'border-box',
            color: '#e8f4ff',
            transition: 'width 0.3s ease',
          },
        }}
      >
        <Box
          className="drawer-brand"
          sx={{
            p: 1.5,
            display: 'flex',
            alignItems: 'center',
            justifyContent: isDrawerMinimized ? 'center' : 'flex-start',
            gap: 1,
            borderBottom: '1px solid rgba(0,229,255,0.12)',
            minHeight: 64,
          }}
        >
          <NavbarBrand tag={Link} to="/" className="custom-navbar-brand">
            <img
              src="/circuitCodeCraft.ico"
              alt="Circuit Code Craft"
              style={{ width: 33, height: 28 }}
            />
            {!isDrawerMinimized && (
              <span
                style={{
                  fontFamily: 'Orbitron, sans-serif',
                  fontSize: '0.75rem',
                  letterSpacing: '0.06em',
                  color: '#e8f4ff',
                  marginLeft: 8,
                }}
              >
                Projects
              </span>
            )}
          </NavbarBrand>
        </Box>

        <List sx={{ px: isDrawerMinimized ? 0.5 : 1, pt: 1 }}>
          {!isDrawerMinimized && (
            <Typography className="drawer-section-label" sx={{ px: 1.5, pt: 1.5, pb: 1 }}>
              Domains
            </Typography>
          )}

          <ListItemButton
            selected={selectedContent === 'electrical'}
            onClick={() => handleSubmenuClick('electrical')}
            className="menu-item"
            sx={{
              mx: isDrawerMinimized ? 0 : 0.5,
              justifyContent: isDrawerMinimized ? 'center' : 'flex-start',
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: isDrawerMinimized ? 'auto' : 36,
                display: 'flex',
                justifyContent: 'center',
              }}
            >
              <ElectricBolt sx={{ color: '#ffca28' }} />
            </ListItemIcon>
            {!isDrawerMinimized && <ListItemText primary="Electrical" />}
          </ListItemButton>

          <ListItemButton
            onClick={handleComputerClick}
            className="menu-item"
            selected={
              selectedContent === 'ogooueHvac' ||
              selectedContent === 'counter' ||
              selectedContent === 'fetchData'
            }
            sx={{
              mx: isDrawerMinimized ? 0 : 0.5,
              justifyContent: isDrawerMinimized ? 'center' : 'flex-start',
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: isDrawerMinimized ? 'auto' : 36,
                display: 'flex',
                justifyContent: 'center',
              }}
            >
              <Computer sx={{ color: '#00e5ff' }} />
            </ListItemIcon>
            {!isDrawerMinimized && <ListItemText primary="Computer" />}
            {!isDrawerMinimized &&
              (openComputer ? (
                <ExpandLess sx={{ color: '#8ba3b8' }} />
              ) : (
                <ExpandMore sx={{ color: '#8ba3b8' }} />
              ))}
          </ListItemButton>

          {!isDrawerMinimized && (
            <Collapse in={openComputer} timeout="auto" unmountOnExit>
              <List component="div" disablePadding sx={{ position: 'relative', pl: 1 }}>
                <Box
                  sx={{
                    position: 'absolute',
                    left: 28,
                    top: 4,
                    bottom: 4,
                    width: 2,
                    borderRadius: 1,
                    background: 'linear-gradient(180deg, #00e5ff55, #7c4dff44)',
                  }}
                />
                {[
                  { id: 'ogooueHvac', label: 'Ogooué HVAC' },
                  { id: 'counter', label: 'Traffic' },
                  { id: 'fetchData', label: 'Smart Home' },
                ].map((item) => (
                  <ListItemButton
                    key={item.id}
                    className="submenu-item"
                    sx={{ pl: 2, mx: 2.5, my: 0.25 }}
                    onClick={() => handleSubmenuClick(item.id)}
                    selected={selectedContent === item.id}
                  >
                    <ListItemText primary={item.label} />
                  </ListItemButton>
                ))}
              </List>
            </Collapse>
          )}

          <ListItemButton
            onClick={() => handleSubmenuClick('software')}
            selected={selectedContent === 'software'}
            className="menu-item"
            sx={{
              mx: isDrawerMinimized ? 0 : 0.5,
              justifyContent: isDrawerMinimized ? 'center' : 'flex-start',
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: isDrawerMinimized ? 'auto' : 36,
                display: 'flex',
                justifyContent: 'center',
              }}
            >
              <Code sx={{ color: '#00e676' }} />
            </ListItemIcon>
            {!isDrawerMinimized && <ListItemText primary="Software" />}
          </ListItemButton>
        </List>

        {!isMobile && (
          <Box
            sx={{
              position: 'fixed',
              bottom: 16,
              left: isDrawerMinimized ? miniDrawerWidth / 2 - 18 : fullDrawerWidth - 48,
              zIndex: 1301,
              transition: 'left 0.3s ease',
            }}
          >
            <IconButton onClick={toggleMinimize} className="drawer-toggle-btn" size="small">
              {isDrawerMinimized ? <ArrowRight /> : <ArrowLeft />}
            </IconButton>
          </Box>
        )}
      </Drawer>

      {!isMobile && (
        <Box
          className="projects-divider"
          sx={{ left: drawerWidth, transition: 'left 0.3s ease' }}
        />
      )}

      <Box
        component="main"
        className="projects-main"
        sx={{
          flexGrow: 1,
          p: { xs: 2, md: 3 },
          width: isMobile ? '100%' : `calc(100% - ${drawerWidth}px)`,
          transition: 'width 0.3s ease',
        }}
      >
        {isMobile && (
          <AppBar position="fixed" className="projects-appbar" elevation={0}>
            <Toolbar>
              <IconButton edge="start" color="inherit" onClick={handleDrawerOpen} sx={{ mr: 1.5, color: '#00e5ff' }}>
                <MenuIcon />
              </IconButton>
              <NavbarBrand tag={Link} to="/" className="custom-navbar-brand">
                <img
                  src="/circuitCodeCraft.ico"
                  alt="Circuit Code Craft"
                  style={{ width: 33, height: 28 }}
                />
                <span
                  style={{
                    fontFamily: 'Orbitron, sans-serif',
                    fontSize: '0.8rem',
                    letterSpacing: '0.06em',
                    marginLeft: 8,
                    color: '#e8f4ff',
                  }}
                >
                  CircuitCodeCraft
                </span>
              </NavbarBrand>
            </Toolbar>
          </AppBar>
        )}
        {isMobile && <Toolbar />}
        {renderContent()}
      </Box>
    </Box>
  );
}
