import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Button, Container, Card, Alert, Row, Col } from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';
import { FaSignInAlt, FaEnvelope, FaLock, FaUserPlus } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      setError('');
      setLoading(true);
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError('Failed to log in');
      console.error(err);
    }
    
    setLoading(false);
  };

  return (
    <Container className="py-5 auth-page">
      <Row className="justify-content-center">
        <Col md={6}>
          <Card>
            <Card.Body>
              <div className="text-center mb-4">
                <div className="d-flex justify-content-center mb-3">
                  <div className="bg-primary rounded-circle d-flex align-items-center justify-content-center" style={{ width: '64px', height: '64px' }}>
                    <FaSignInAlt size={24} />
                  </div>
                </div>
                <h2 className="mb-1">{t('auth.login.title')}</h2>
                <p className="text-muted">{t('auth.login.subtitle')}</p>
              </div>
              {error && <Alert variant="danger">{error}</Alert>}
              <Form onSubmit={handleSubmit}>
                <Form.Group id="email" className="mb-3">
                  <Form.Label className="d-flex align-items-center">
                    <FaEnvelope className="me-2" /> {t('auth.login.email')}
                  </Form.Label>
                  <Form.Control 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required 
                  />
                </Form.Group>
                
                <Form.Group id="password" className="mb-4">
                  <Form.Label className="d-flex align-items-center">
                    <FaLock className="me-2" /> {t('auth.login.password')}
                  </Form.Label>
                  <Form.Control 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required 
                  />
                </Form.Group>
                
                <Button 
                  disabled={loading} 
                  className="w-100 mb-3" 
                  type="submit"
                >
                  {t('auth.login.signIn')}
                </Button>
                
                <div className="text-center">
                  <Button 
                    variant="outline-secondary" 
                    onClick={() => navigate('/register')}
                    className="d-flex align-items-center justify-content-center mx-auto"
                  >
                    <FaUserPlus className="me-2" /> {t('auth.login.createAccount')}
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Login;