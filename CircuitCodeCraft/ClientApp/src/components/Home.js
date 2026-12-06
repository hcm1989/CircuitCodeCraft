import React, { Component } from 'react';
import Avatar from '@mui/material/Avatar';
import { Container, Typography, Box, Button } from '@mui/material';
import { ArrowForward, GitHub, PrecisionManufacturing, X } from '@mui/icons-material';
import { Link as RouterLink } from 'react-router-dom';
import { publicSrc } from '../publicSrc';

const spectrum = [
  { label: 'Energy', accent: '#7c4dff' },
  { label: 'Embedded', accent: '#00e5ff' },
  { label: 'PCB', accent: '#ff9100' },
  { label: 'Communication Protocols', accent: '#40c4ff' },
  { label: 'AI', accent: '#ffca28' },
  { label: '3D Print', accent: '#ff2e97' },
  { label: 'HVAC', accent: '#00e676' },
];

const accounts = [
  {
    name: 'X',
    href: 'https://x.com/heldercmateus',
    label: 'Hélder Mateus on X',
    Icon: X,
  },
  {
    name: 'GitHub',
    href: 'https://github.com/hcm1989',
    label: 'Hélder Mateus on GitHub',
    Icon: GitHub,
  },
];

export class Home extends Component {
  static displayName = Home.name;

  render() {
    return (
      <Container
        maxWidth="lg"
        disableGutters
        sx={{
          py: { xs: 4, md: 6 },
          color: '#e8f4ff',
          px: { xs: 0, sm: 1 },
        }}
      >
        <Box
          className="glass-panel"
          sx={{
            textAlign: 'center',
            mb: 5,
            px: { xs: 2.5, md: 5 },
            py: { xs: 4, md: 6 },
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              top: 12,
              left: 12,
              width: 28,
              height: 28,
              borderTop: '2px solid #00e5ff',
              borderLeft: '2px solid #00e5ff',
              opacity: 0.7,
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              bottom: 12,
              right: 12,
              width: 28,
              height: 28,
              borderBottom: '2px solid #7c4dff',
              borderRight: '2px solid #7c4dff',
              opacity: 0.7,
            }}
          />

          <Box sx={{ mb: 2 }}>
            <span className="status-live">Systems Online</span>
          </Box>

          <Box className="avatar-glow" sx={{ mb: 3, mx: 'auto' }}>
            <Avatar
              alt="Hélder Mateus"
              src={publicSrc('/images/IMG_20250718_100917_resized_1.jpg')}
              sx={{
                width: { xs: 140, md: 180 },
                height: { xs: 140, md: 180 },
                transition: 'transform 0.35s ease',
                '&:hover': {
                  transform: 'scale(1.06)',
                },
              }}
            />
          </Box>

          <Typography
            variant="overline"
            sx={{
              fontFamily: '"Orbitron", sans-serif',
              letterSpacing: '0.25em',
              color: '#00e5ff',
              display: 'block',
              mb: 1,
            }}
          >
            Engineer · Builder · Creator
          </Typography>

          <Typography
            component="h1"
            className="tech-title gradient-text"
            sx={{
              fontSize: { xs: '1.65rem', sm: '2.1rem', md: '2.6rem' },
              lineHeight: 1.25,
              mb: 1.5,
              fontWeight: 700,
            }}
          >
            Hélder Mateus
          </Typography>

          <Typography
            sx={{
              fontFamily: '"Orbitron", sans-serif',
              fontSize: { xs: '0.95rem', md: '1.15rem' },
              letterSpacing: '0.06em',
              color: '#8ba3b8',
              mb: 1,
            }}
          >
            Fusion of Engineering &amp; Technology
          </Typography>

          <div className="hero-line" />

          <p className="lead-copy">
            I work with AI, embedded systems, PCBs, communication protocols, energy, 3D printing, and HVAC.
            I like to bring these areas together in real systems.
          </p>

          <div className="account-row">
            <Button
              className="btn-neon"
              component={RouterLink}
              to="/main-projects"
              endIcon={<ArrowForward />}
            >
              Explore Projects
            </Button>
            {accounts.map((account) => {
              const Icon = account.Icon;
              return (
                <a
                  key={account.name}
                  className={account.name === 'X' ? 'account-link account-link-mark' : 'account-link'}
                  href={account.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={account.label}
                >
                  <Icon sx={{ fontSize: 18 }} />
                  {account.name === 'X' ? null : account.name}
                </a>
              );
            })}
          </div>
        </Box>

        <Box sx={{ textAlign: 'center', mb: 5 }}>
          <div className="section-label" style={{ justifyContent: 'center' }}>
            Tech Spectrum
          </div>
          <p className="section-note">The areas I work in.</p>
          <div className="spectrum-grid">
            {spectrum.map((item) => (
              <div
                key={item.label}
                className="spectrum-item"
                style={{ '--accent': item.accent }}
              >
                {item.label}
              </div>
            ))}
          </div>
        </Box>

        <Box className="glass-panel control-panel" sx={{ mb: 5 }}>
          <div className="control-mark" aria-hidden="true">
            <PrecisionManufacturing sx={{ fontSize: 30 }} />
          </div>
          <div>
            <div className="section-label">Where I add AI</div>
            <Typography
              component="h2"
              className="tech-title"
              sx={{
                fontSize: { xs: '1.2rem', md: '1.45rem' },
                color: '#e8f4ff',
                mb: 1,
              }}
            >
              Automation &amp; Control
            </Typography>
            <p className="control-copy">
              This is the kind of work I enjoy most. I design automation and
              control, and I like to put AI inside these systems, so they can
              notice what is happening and act on their own.
            </p>
          </div>
        </Box>

        <Box
          className="glass-panel"
          sx={{
            textAlign: 'center',
            px: { xs: 2.5, md: 4 },
            py: { xs: 3.5, md: 4.5 },
          }}
        >
          <Typography
            className="tech-title"
            sx={{
              fontSize: { xs: '1.1rem', md: '1.35rem' },
              mb: 1.5,
              color: '#e8f4ff',
            }}
          >
            See it in a real build
          </Typography>
          <p className="lead-copy lead-copy-tight">
            The project pages show how this work looks in practice.
          </p>
          <Button
            className="btn-neon"
            component={RouterLink}
            to="/main-projects"
            endIcon={<ArrowForward />}
          >
            View Projects
          </Button>
        </Box>
      </Container>
    );
  }
}
