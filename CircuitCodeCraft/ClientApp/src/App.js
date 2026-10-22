import React, { Component } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './components/Home';
import { Counter } from './components/Counter';
import { FetchData } from './components/FetchData';
import { MainProjects } from './components/MainProjects';
import { ProjectArticle, SectionPlaceholder } from './components/ProjectArticle';
import { projects, sections, defaultProject } from './content/loadProjects';
import './custom.css';

export default class App extends Component {
  static displayName = App.name;

  render() {
    return (
      <Routes>
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/counter" element={<Layout><Counter /></Layout>} />
        <Route path="/fetch-data" element={<Layout><FetchData /></Layout>} />
        <Route element={<MainProjects />}>
          <Route path="/main-projects" element={<ProjectArticle project={defaultProject} />} />
          {sections.filter((section) => section.path).map((section) => (
            <Route
              key={section.id}
              path={section.path}
              element={<SectionPlaceholder text={section.placeholder} />}
            />
          ))}
          {projects.map((project) => (
            <Route
              key={project.slug}
              path={project.path}
              element={<ProjectArticle project={project} />}
            />
          ))}
        </Route>
        <Route path="*" element={<Layout />} />
      </Routes>
    );
  }
}
