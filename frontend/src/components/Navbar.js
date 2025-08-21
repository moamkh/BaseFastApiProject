import React, { useContext } from 'react';
import { Navbar as BootstrapNavbar, Nav, Container, Button, Dropdown } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaCode, FaTrophy, FaUserPlus, FaSignInAlt, FaSignOutAlt, FaPlus, FaGlobe } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../contexts/AuthContext';

function Navbar() {
  const { currentUser, logout, isCreator } = useAuth();
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    // Set document direction for RTL support
    document.documentElement.dir = lng === 'fa' ? 'rtl' : 'ltr';
  };

  return (
    <BootstrapNavbar bg="dark" variant="dark" expand="lg" className="py-3">
      <Container>
        <BootstrapNavbar.Brand as={Link} to="/" className="d-flex align-items-center">
          <FaCode className="me-2" />
          <span>{t('navbar.brand')}</span>
        </BootstrapNavbar.Brand>
        <BootstrapNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BootstrapNavbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/" className="d-flex align-items-center">
              <FaTrophy className="me-2" /> {t('navbar.tournaments')}
            </Nav.Link>
            {currentUser && isCreator && (
              <Nav.Link as={Link} to="/create" className="d-flex align-items-center">
                <FaPlus className="me-2" /> {t('navbar.createTournament')}
              </Nav.Link>
            )}
          </Nav>
          <Nav>
            <Dropdown className="me-3">
              <Dropdown.Toggle variant="outline-light" id="dropdown-language">
                <FaGlobe className="me-2" />
                {t('language.switch')}
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item onClick={() => changeLanguage('en')}>
                  {t('language.english')}
                </Dropdown.Item>
                <Dropdown.Item onClick={() => changeLanguage('fa')}>
                  {t('language.persian')}
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
            {currentUser ? (
              <>
                <Nav.Item className="d-flex align-items-center text-white me-3">
                  {currentUser.email}
                </Nav.Item>
                <Button variant="outline-light" onClick={logout} className="d-flex align-items-center">
                  <FaSignOutAlt className="me-2" /> {t('navbar.logout')}
                </Button>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/login" className="d-flex align-items-center me-2">
                  <FaSignInAlt className="me-2" /> {t('navbar.login')}
                </Nav.Link>
                <Nav.Link as={Link} to="/register" className="d-flex align-items-center">
                  <FaUserPlus className="me-2" /> {t('navbar.register')}
                </Nav.Link>
              </>
            )}
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
}

export default Navbar;