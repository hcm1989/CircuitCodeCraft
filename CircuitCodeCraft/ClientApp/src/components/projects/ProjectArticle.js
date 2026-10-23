import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Container, Link, Typography } from '@mui/material';

const HREFS = {
  SuperIntelligentHome: '/main-projects/superintelligenthome',
  Mystique: '/main-projects/mystique',
  Sentinel: '/main-projects/sentinel',
};

export function LinkedCopy({ text, names }) {
  const pattern = new RegExp(`(${names.join('|')})`, 'g');
  const parts = text.split(pattern);
  return parts.map((part, index) => (
    names.includes(part) ? (
      <Link
        key={index}
        component={RouterLink}
        to={HREFS[part]}
        sx={{ color: '#00e5ff' }}
      >
        {part}
      </Link>
    ) : (
      <React.Fragment key={index}>{part}</React.Fragment>
    )
  ));
}

function Figure({ src, alt, title, maxWidth }) {
  return (
    <figure
      className="figure"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        marginBottom: '2rem',
      }}
    >
      <img
        src={src}
        className="figure-img img-fluid rounded"
        alt={alt}
        title={title}
        style={{ width: '100%', maxWidth, height: 'auto' }}
      />
      <figcaption className="figure-caption">{title}</figcaption>
    </figure>
  );
}

export function ProjectArticle({ title, blocks, linkNames }) {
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
        }}
      >
        <Typography
          component="h1"
          className="tech-title gradient-text"
          sx={{
            fontSize: { xs: '1.35rem', md: '1.85rem' },
            fontWeight: 700,
            mb: 2,
            lineHeight: 1.3,
          }}
        >
          {title}
        </Typography>
        {blocks.map((block) => (
          block.src ? (
            <Figure
              key={block.src}
              src={block.src}
              alt={block.alt}
              title={block.title}
              maxWidth={block.maxWidth}
            />
          ) : (
            <Typography
              key={block.text}
              variant="body1"
              sx={{
                color: '#8ba3b8',
                lineHeight: 1.85,
                textAlign: 'justify',
                mb: 2,
              }}
            >
              <LinkedCopy text={block.text} names={linkNames} />
            </Typography>
          )
        ))}
      </Box>
    </Container>
  );
}
