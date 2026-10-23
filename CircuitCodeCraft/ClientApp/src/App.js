import React, { Component } from 'react';
import { Route, Routes } from 'react-router-dom';
import AppRoutes from './AppRoutes';
import { Layout } from './components/Layout';
import { MainProjects } from './components/MainProjects';
import { catalog } from './projects/catalog';
import './custom.css';

export default class App extends Component {
  static displayName = App.name;

  render() {
    return (
      <Routes>
        <Route path={catalog.projectsPath} element={<MainProjects />}>
          {catalog.projectRoutes().map((route) => (
            route.index
              ? <Route key={route.key} index element={route.element} />
              : <Route key={route.key} path={route.path} element={route.element} />
          ))}
        </Route>
        <Route
          path="*"
          element={
            <Layout>
              <Routes>
                {AppRoutes.map((route, index) => {
                  const { element, ...rest } = route;
                  return <Route key={index} {...rest} element={element} />;
                })}
              </Routes>
            </Layout>
          }
        />
      </Routes>
    );
  }
}
