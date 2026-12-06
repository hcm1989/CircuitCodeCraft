import React from 'react';
import { Box, Chip, Container, Stack, Typography } from '@mui/material';
import { publicSrc } from '../../publicSrc';
import './computer/OgooueHvac.css';

export function ProjectPage({ kicker, title, tags = [], sections }) {
  return (
    <Container
      maxWidth="lg"
      sx={{
        py: { xs: 3, md: 5 },
        color: '#e8f4ff',
        minHeight: '80vh',
      }}
    >
      <Box
        className="glass-panel"
        sx={{
          px: { xs: 2.5, md: 4 },
          py: { xs: 3, md: 4 },
          mb: 4,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            top: 12,
            left: 12,
            width: 22,
            height: 22,
            borderTop: '2px solid #00e5ff',
            borderLeft: '2px solid #00e5ff',
            opacity: 0.6,
          }}
        />

        {kicker ? (
          <Typography
            variant="overline"
            sx={{
              fontFamily: '"Orbitron", sans-serif',
              letterSpacing: '0.2em',
              color: '#00e5ff',
              display: 'block',
              mb: 1,
            }}
          >
            {kicker}
          </Typography>
        ) : null}

        <Typography
          component="h1"
          className="tech-title gradient-text"
          sx={{
            fontSize: { xs: '1.35rem', md: '1.85rem' },
            fontWeight: 700,
            mb: tags.length ? 2 : 0,
            lineHeight: 1.3,
          }}
        >
          {title}
        </Typography>

        {tags.length > 0 && (
          <Stack direction="row" flexWrap="wrap" gap={1}>
            {tags.map((tag) => (
              <Chip
                key={tag}
                label={tag}
                size="small"
                sx={{
                  fontFamily: '"Orbitron", sans-serif',
                  fontSize: '0.6rem',
                  letterSpacing: '0.06em',
                  color: '#00e5ff',
                  border: '1px solid rgba(0,229,255,0.3)',
                  background: 'rgba(0,229,255,0.06)',
                }}
              />
            ))}
          </Stack>
        )}
      </Box>

      {sections.map((section, index) => {
        const Icon = section.icon;
        const lastParagraph = section.paragraphs.length - 1;
        const isLast = index === sections.length - 1;
        const figures = section.figures || (section.figure ? [section.figure] : []);
        return (
          <React.Fragment key={section.heading}>
            <Box className="tech-card" sx={{ mb: isLast && figures.length === 0 ? 0 : 4 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                {Icon ? <Icon sx={{ color: section.iconColor || '#00e5ff', fontSize: 22 }} /> : null}
                <Typography
                  className="tech-title"
                  sx={{ fontSize: '0.9rem', letterSpacing: '0.08em', color: '#e8f4ff' }}
                >
                  {section.heading}
                </Typography>
              </Box>
              {section.paragraphs.map((paragraph, paragraphIndex) => (
                <p
                  key={paragraphIndex}
                  className={
                    paragraphIndex === lastParagraph && !section.repos
                      ? 'hvac-copy hvac-copy-last'
                      : 'hvac-copy'
                  }
                >
                  {paragraph}
                </p>
              ))}
              {section.repos ? (
                <div className="repo-list">
                  {section.repos.map((repo) => (
                    <a
                      key={repo.href}
                      className="repo-link"
                      href={repo.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="repo-name">{repo.name}</span>
                      <span className="repo-text">{repo.text}</span>
                    </a>
                  ))}
                </div>
              ) : null}
            </Box>
            {figures.map((figure) => (
              <figure key={figure.src} className="figure hvac-figure">
                <img
                  src={publicSrc(figure.src)}
                  className={
                    figure.wide
                      ? 'figure-img img-fluid rounded hvac-figure-wide'
                      : 'figure-img img-fluid rounded'
                  }
                  alt={figure.alt}
                />
                <figcaption className="figure-caption">{figure.caption}</figcaption>
              </figure>
            ))}
          </React.Fragment>
        );
      })}
    </Container>
  );
}
