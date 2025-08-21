import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaGithub, FaTwitter, FaDiscord, FaLink, FaCode } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="py-4 mt-auto">
      <Container>
        <Row>
          <Col md={6}>
            <h5 className="d-flex align-items-center">
              <FaCode className="me-2 text-primary" /> {t('navbar.brand')}
            </h5>
            <p className="text-muted">{t('footer.slogan')}</p>
          </Col>
          <Col md={3}>
            <h5>{t('footer.links.title')}</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="#" className="d-flex align-items-center">
                  <FaLink className="me-2" size={12} /> {t('footer.links.about')}
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="d-flex align-items-center">
                  <FaLink className="me-2" size={12} /> {t('footer.links.contact')}
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="d-flex align-items-center">
                  <FaLink className="me-2" size={12} /> {t('footer.links.privacy')}
                </a>
              </li>
            </ul>
          </Col>
          <Col md={3}>
            <h5>{t('footer.connect.title')}</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="#" className="d-flex align-items-center">
                  <FaTwitter className="me-2" /> {t('footer.connect.twitter')}
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="d-flex align-items-center">
                  <FaGithub className="me-2" /> {t('footer.connect.github')}
                </a>
              </li>
              <li className="mb-2">
                <a href="#" className="d-flex align-items-center">
                  <FaDiscord className="me-2" /> {t('footer.connect.discord')}
                </a>
              </li>
            </ul>
          </Col>
        </Row>
        <hr className="bg-secondary" />
        <Row>
          <Col className="text-center">
            <p className="mb-0 text-muted">&copy; {new Date().getFullYear()} {t('footer.copyright')}</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;