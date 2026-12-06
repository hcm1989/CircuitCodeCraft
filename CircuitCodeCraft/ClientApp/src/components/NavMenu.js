import React, { Component } from 'react';
import { Collapse, Navbar, NavbarBrand, NavbarToggler, NavItem, NavLink } from 'reactstrap';
import { Link, NavLink as RouterNavLink } from 'react-router-dom';
import { PROJECTS_PATH } from '../projects/defineProject';
import { publicSrc } from '../publicSrc';
import './NavMenu.css';

export class NavMenu extends Component {
  static displayName = NavMenu.name;

  constructor(props) {
    super(props);

    this.toggleNavbar = this.toggleNavbar.bind(this);
    this.state = {
      collapsed: true
    };
  }

  toggleNavbar() {
    this.setState({
      collapsed: !this.state.collapsed
    });
  }

  render() {
    return (
      <header className="site-header">
        <Navbar className="navbar-expand-sm navbar-toggleable-sm" container dark>
          <NavbarBrand tag={Link} to="/" className="custom-navbar-brand">
            <img
              src={publicSrc('/circuitCodeCraft.ico')}
              alt="Circuit Code Craft"
            />
            <span className="brand-text">CircuitCodeCraft</span>
          </NavbarBrand>
          <NavbarToggler onClick={this.toggleNavbar} className="mr-2" />
          <Collapse className="d-sm-inline-flex flex-sm-row-reverse" isOpen={!this.state.collapsed} navbar>
            <ul className="navbar-nav flex-grow">
              <NavItem>
                <NavLink tag={RouterNavLink} className="text-light" to="/" end>
                  Home
                </NavLink>
              </NavItem>
              <NavItem>
                <NavLink tag={RouterNavLink} className="text-light" to={PROJECTS_PATH}>
                  Projects
                </NavLink>
              </NavItem>
            </ul>
          </Collapse>
        </Navbar>
      </header>
    );
  }
}
