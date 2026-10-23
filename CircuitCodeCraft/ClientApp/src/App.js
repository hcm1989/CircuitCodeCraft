import React, { Component } from 'react';
import { Route, Routes } from 'react-router-dom';
import AppRoutes from './AppRoutes';
import { Layout } from './components/Layout';
import { MainProjects } from './components/MainProjects';
import './custom.css';

export default class App extends Component {
  static displayName = App.name;

  render() {
    return (
      <Routes>
        <Route path="/main-projects" element={<MainProjects />} />
        {/* All other routes use Layout */}
        <Route
          path="*"
          element={
            <Layout>
              <Routes>
                {AppRoutes.filter(r => r.path !== '/main-projects').map((route, index) => {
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