import React, { Component } from 'react';
import { Collapse, Navbar, NavbarBrand, NavbarToggler, NavItem, NavLink } from 'reactstrap';
import { Link } from 'react-router-dom';
import './NavMenu.css';

export class NavMenu extends Component {
  static displayName = NavMenu.name;

  constructor (props) {
    super(props);

    this.toggleNavbar = this.toggleNavbar.bind(this);
    this.state = {
      collapsed: true
    };
  }

  toggleNavbar () {
    this.setState({
      collapsed: !this.state.collapsed
    });
  }

  render() {
    return (
        <header>
          <Navbar className="navbar-expand-sm navbar-toggleable-sm ng-white box-shadow mb-3" container light>
            <NavbarToggler onClick={this.toggleNavbar} className="mr-2" />
            <NavbarBrand tag={Link} to="/" className="custom-navbar-brand">
              <img
                  src="/circuitCodeCraft.ico"
                  alt="Circuit Code Craft"
                  style={{ width: 35, height: 30}}
              />
            </NavbarBrand>
            <Collapse className="d-sm-inline-flex flex-sm-row-reverse" isOpen={!this.state.collapsed} navbar>
              <ul className="navbar-nav flex-grow">
                <NavItem>
                  <NavLink tag={Link} to="/" className="custom-navbar-brand-item">
                    <img
                        src="/circuitCodeCraft.ico"
                        alt="Circuit Code Craft"
                        style={{ width: 35, height: 30}}
                    />
                  </NavLink>
                </NavItem>
                <NavItem>
                  <NavLink tag={Link} className="text-light" to="/main-projects">Projects</NavLink>
                </NavItem>
                <NavItem>
                  <NavLink tag={Link} className="text-light" to="/counter">Counter</NavLink>
                </NavItem>
              </ul>
            </Collapse>
          </Navbar>
        </header>
    );
  }
}
