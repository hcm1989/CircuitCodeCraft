import React, { Component } from 'react';
import { Container } from 'reactstrap';
import { NavMenu } from './NavMenu';

export class Layout extends Component {
  static displayName = Layout.name;

  render() {
    return (
      <div className="app-shell">
        <NavMenu />
        <Container tag="main" className="layout-main">
          {this.props.children}
        </Container>
      </div>
    );
  }
}
