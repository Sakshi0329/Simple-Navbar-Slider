import React from 'react';
import { Container, Nav, Navbar, Button } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';
import styled from 'styled-components';
import navlogo from "../assets/navlogo.jpg";


const StyledNavbarCollapse = styled(Navbar.Collapse)`
  transition: none ;

  @media (max-width: 991.98px) {
    position: fixed ;
    top: 57px ; 
    right: 0 ;
    height: calc(30% - 0px) ;
    width: 150px ;
    background-color: #212529 ; 
    padding: 1rem ;
    box-shadow: -4px 0 8px rgba(0, 0, 0, 0.3) ;
    overflow-y: auto ;
    transform: translateX(100%) ;
    transition: transform 0.3s ease-in-out ;
    z-index: 1040 ; 
    border-radius: 0 0 0 10px ;

    &.show {
      transform: translateX(0) ;
    }

    .nav {
      flex-direction: column ;
    }

    .nav-link {
      padding: 10px 0 ;
      color: white ;
      &:hover,
      &.active {
        color: #ff9800 ;
      }
    }
  }
`;

export const CustomNavbar = ({ user }) => {
  return (
    <Navbar bg="dark" data-bs-theme="dark" expand="lg" collapseOnSelect>
      <Container fluid>
        {/* Brand */}
       <Navbar.Brand as={NavLink} to="/" style={{ fontWeight: 'bold', fontSize: '1.25rem', display: 'flex', alignItems: 'center' }}>
  {/* <img src={navlogo} alt="StarPip Logo" style={{ height: '40px', width: '40px', marginRight: '10px' }} /> */}
  StarPip
</Navbar.Brand>


        <StyledNavbarCollapse id="basic-navbar-nav">
          <Nav className="me-auto flex-column flex-lg-row">
            <NavLink to="/" className="nav-link">
              Home
            </NavLink>
            <NavLink to="/about" className="nav-link">
              About
            </NavLink>
            <NavLink to="/contact" className="nav-link">
              Contact
            </NavLink>
            <NavLink to="/services" className="nav-link">
              Services
            </NavLink>
            <NavLink to="/images" className="nav-link">
              Images
            </NavLink>
          </Nav>
        </StyledNavbarCollapse>

        <div className="ms-auto d-flex align-items-center gap-2">
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          {user ? (
            <NavLink to="/profile">
              <Button variant="light" size="sm">
                Hi, {user.name}
              </Button>
            </NavLink>
          ) : (
            <>
              <NavLink to="/register">
                <Button variant="outline-light" size="sm">
                  Register
                </Button>
              </NavLink>
              <NavLink to="/login">
                <Button variant="light" size="sm">
                  Login
                </Button>
              </NavLink>
            </>
          )}
        </div>
      </Container>
    </Navbar>
  );
};