import React, { Component } from 'react';
import Avatar from '@mui/material/Avatar';
import {
  Container,
  Typography,
  Box,
  Button,
  Grid,
  Chip,
} from '@mui/material';
import {
  ElectricBolt,
  Computer,
  Code,
  IntegrationInstructions,
  AutoFixHigh,
  Explore,
  ArrowForward,
} from '@mui/icons-material';
import { Link as RouterLink } from 'react-router-dom';

const expertise = [
  {
    icon: ElectricBolt,
    color: '#ffca28',
    title: 'Electrical Engineering',
    text: 'From designing circuits to optimizing power systems — efficiency and reliability in every build.',
  },
  {
    icon: Computer,
    color: '#00e5ff',
    title: 'Computer Engineering',
    text: 'Hardware design, embedded systems, and seamless hardware–software integration.',
  },
  {
    icon: Code,
    color: '#00e676',
    title: 'Software Development',
    text: 'Intuitive, high-performance software that powers the hardware I design.',
  },
];

const portfolioFocus = [
  {
    icon: IntegrationInstructions,
    color: '#ff2e97',
    title: 'Integrated Systems',
    text: 'Projects where hardware and software collaborate to solve real-world problems.',
  },
  {
    icon: AutoFixHigh,
    color: '#7c4dff',
    title: 'Automation & Control',
    text: 'Smarter, responsive, and user-friendly systems for Industry 4.0.',
  },
  {
    icon: Explore,
    color: '#40c4ff',
    title: 'Innovation at the Edge',
    text: 'Exploring new possibilities where electronics, computing, and software meet.',
  },
];

const techStack = [
  'ESP32',
  'Raspberry Pi',
  'Modbus',
  'HVAC',
  'Embedded',
  'C# / .NET',
  'React',
  'IoT',
  'Industry 4.0',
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
        {/* ========== HERO ========== */}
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
          {/* Corner accents */}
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
              src="/images/IMG_20250718_100917_resized_1.jpg"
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

          <Typography
            sx={{
              color: '#8ba3b8',
              maxWidth: 560,
              mx: 'auto',
              fontSize: { xs: '0.95rem', md: '1.05rem' },
              mb: 3,
            }}
          >
            I blend electrical, computer, and software technologies to craft
            innovative systems — from embedded IoT to industrial energy management.
          </Typography>

          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: 1.5,
            }}
          >
            <Button
              className="btn-neon"
              component={RouterLink}
              to="/main-projects"
              endIcon={<ArrowForward />}
            >
              Explore Projects
            </Button>
            <Button
              className="btn-neon-outline"
              component={RouterLink}
              to="/main-projects"
            >
              Browse Work
            </Button>
          </Box>
        </Box>

        {/* ========== TECH STACK ========== */}
        <Box sx={{ textAlign: 'center', mb: 5 }}>
          <div className="section-label" style={{ justifyContent: 'center' }}>
            Tech Spectrum
          </div>
          <Box sx={{ mt: 1.5, display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
            {techStack.map((tag) => (
              <span key={tag} className="tech-tag">
                {tag}
              </span>
            ))}
          </Box>
        </Box>

        {/* ========== EXPERTISE ========== */}
        <Box sx={{ mb: 5 }}>
          <Typography
            component="h2"
            className="tech-title"
            sx={{
              fontSize: { xs: '1.2rem', md: '1.4rem' },
              color: '#e8f4ff',
              mb: 0.5,
            }}
          >
            My Expertise
          </Typography>
          <div className="section-label">Core Domains</div>

          <Grid container spacing={2.5} sx={{ mt: 1 }}>
            {expertise.map((item) => {
              const Icon = item.icon;
              return (
                <Grid size={{ xs: 12, md: 4 }} key={item.title}>
                  <Box className="tech-card" sx={{ height: '100%' }}>
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mb: 2,
                        background: `rgba(${item.color === '#ffca28' ? '255,202,40' : item.color === '#00e5ff' ? '0,229,255' : '0,230,118'}, 0.1)`,
                        border: `1px solid ${item.color}44`,
                        boxShadow: `0 0 16px ${item.color}22`,
                      }}
                    >
                      <Icon sx={{ color: item.color, fontSize: 28 }} />
                    </Box>
                    <Typography
                      className="tech-title"
                      sx={{
                        fontSize: '0.95rem',
                        mb: 1,
                        color: '#e8f4ff',
                        letterSpacing: '0.04em',
                      }}
                    >
                      {item.title}
                    </Typography>
                    <Typography sx={{ color: '#8ba3b8', fontSize: '0.92rem' }}>
                      {item.text}
                    </Typography>
                  </Box>
                </Grid>
              );
            })}
          </Grid>
        </Box>

        {/* ========== PORTFOLIO FOCUS ========== */}
        <Box sx={{ mb: 5 }}>
          <Typography
            component="h2"
            className="tech-title"
            sx={{
              fontSize: { xs: '1.2rem', md: '1.4rem' },
              color: '#e8f4ff',
              mb: 0.5,
            }}
          >
            Portfolio Focus
          </Typography>
          <div className="section-label">What I Build</div>

          <Grid container spacing={2.5} sx={{ mt: 1 }}>
            {portfolioFocus.map((item) => {
              const Icon = item.icon;
              return (
                <Grid size={{ xs: 12, md: 4 }} key={item.title}>
                  <Box className="tech-card" sx={{ height: '100%' }}>
                    <Icon sx={{ color: item.color, fontSize: 32, mb: 1.5 }} />
                    <Typography
                      className="tech-title"
                      sx={{
                        fontSize: '0.95rem',
                        mb: 1,
                        color: '#e8f4ff',
                        letterSpacing: '0.04em',
                      }}
                    >
                      {item.title}
                    </Typography>
                    <Typography sx={{ color: '#8ba3b8', fontSize: '0.92rem' }}>
                      {item.text}
                    </Typography>
                  </Box>
                </Grid>
              );
            })}
          </Grid>
        </Box>

        {/* ========== CTA FOOTER ========== */}
        <Box
          className="glass-panel"
          sx={{
            textAlign: 'center',
            px: { xs: 2.5, md: 4 },
            py: { xs: 3.5, md: 4.5 },
          }}
        >
          <Chip
            label="OPEN TO COLLABORATION"
            size="small"
            sx={{
              mb: 2,
              fontFamily: '"Orbitron", sans-serif',
              fontSize: '0.65rem',
              letterSpacing: '0.12em',
              color: '#00e5ff',
              border: '1px solid rgba(0,229,255,0.35)',
              background: 'rgba(0,229,255,0.08)',
            }}
          />
          <Typography
            className="tech-title"
            sx={{
              fontSize: { xs: '1.1rem', md: '1.35rem' },
              mb: 1.5,
              color: '#e8f4ff',
            }}
          >
            Let&apos;s build the next system
          </Typography>
          <Typography
            sx={{
              mb: 3,
              maxWidth: 560,
              mx: 'auto',
              color: '#8ba3b8',
              fontSize: '0.95rem',
            }}
          >
            I share knowledge through project logs, insights, and tutorials.
            Explore my work, learn from real builds, or reach out if you share
            a passion for interdisciplinary engineering.
          </Typography>
          <Button
            className="btn-neon"
            component={RouterLink}
            to="/main-projects"
            endIcon={<ArrowForward />}
          >
            View All Projects
          </Button>
        </Box>
      </Container>
    );
  }
}
