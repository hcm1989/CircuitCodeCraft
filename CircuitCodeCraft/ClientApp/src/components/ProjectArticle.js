import React from 'react';
import { Box, Container, Typography, Link, Button } from '@mui/material';
import { sampleViews } from './sampleViews';

const pageSx = {
  py: 6,
  backgroundColor: '#121212',
  color: '#ffffff',
  minHeight: '100vh',
};

const paragraphSx = {
  textIndent: '2em',
  lineHeight: 2,
  mb: 3,
};

const figureStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  marginBottom: '2rem',
};

function ProjectArticle({ project }) {
  if (project.render) {
    const View = sampleViews[project.render];
    return <View />;
  }

  const nodes = [];
  for (let index = 0; index < project.blocks.length; index += 1) {
    const block = project.blocks[index];
    const next = project.blocks[index + 1];
    if (block.type === 'title' && next && next.type === 'subtitle') {
      nodes.push(<Header key={index} title={block.text} subtitle={next.text} />);
      index += 1;
    } else {
      nodes.push(<Block key={index} block={block} />);
    }
  }

  return (
    <Container maxWidth="lg" sx={pageSx}>
      {nodes}
    </Container>
  );
}

function Header({ title, subtitle }) {
  return (
    <Box sx={{ textAlign: 'center', mb: 4 }}>
      <Typography
        variant="h4"
        component="h1"
        gutterBottom
        sx={{ fontWeight: 'bold', color: '#40c4ff' }}
      >
        {title}
      </Typography>
      <Typography variant="subtitle1" component="p" sx={{ color: '#b0bec5', mb: 2 }}>
        {subtitle}
      </Typography>
    </Box>
  );
}

function Block({ block }) {
  if (block.type === 'title') {
    return (
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography
          variant="h4"
          component="h1"
          gutterBottom
          sx={{ fontWeight: 'bold', color: '#40c4ff' }}
        >
          {block.text}
        </Typography>
      </Box>
    );
  }

  if (block.type === 'subtitle') {
    return (
      <Typography variant="subtitle1" component="p" sx={{ color: '#b0bec5', mb: 2, textAlign: 'center' }}>
        {block.text}
      </Typography>
    );
  }

  if (block.type === 'paragraph') {
    return (
      <Typography variant="body1" align="justify" sx={paragraphSx}>
        {block.text}
      </Typography>
    );
  }

  if (block.type === 'figure') {
    return (
      <figure className="figure" style={figureStyle}>
        <img
          src={block.src}
          className="figure-img img-fluid rounded"
          alt={block.alt}
          style={{ width: block.width, height: block.height }}
        />
        <figcaption className="figure-caption" style={{ color: '#b0bec5' }}>{block.caption}</figcaption>
      </figure>
    );
  }

  if (block.type === 'repository') {
    return (
      <Box sx={{ textAlign: 'center', my: 4 }}>
        <Typography variant="h6" component="p" sx={{ mb: 2, color: '#40c4ff' }}>
          {block.heading}
        </Typography>
        <Typography variant="body1" sx={{ mb: 2 }}>
          {block.text}
        </Typography>
        <Button
          variant="contained"
          color="primary"
          href={block.href}
          target="_blank"
          rel="noopener noreferrer"
          sx={{ mt: 1 }}
        >
          {block.label}
        </Button>
        <Typography variant="caption" display="block" sx={{ mt: 1, color: '#90a4ae' }}>
          <Link href={block.href} target="_blank" rel="noopener noreferrer" color="inherit">
            {block.href}
          </Link>
        </Typography>
      </Box>
    );
  }

  return (
    <Typography variant="body2" align="center" sx={{ mt: 4, color: '#78909c' }}>
      {block.text}
    </Typography>
  );
}

function SectionPlaceholder({ text }) {
  return <Typography component="h1" variant="body1">{text}</Typography>;
}

export { ProjectArticle, SectionPlaceholder };
