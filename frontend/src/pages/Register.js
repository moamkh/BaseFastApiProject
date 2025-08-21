import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Button, Container, Card, Alert, Row, Col } from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';
import { FaUserPlus, FaEnvelope, FaLock, FaUserTie, FaArrowLeft } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isCreator, setIsCreator] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      return setError('Passwords do not match');
    }
    
    try {
      setError('');
      setLoading(true);
      await register(email, password, isCreator);
      navigate('/');
    } catch (err) {
      setError('Failed to create an account');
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
                    <FaUserPlus size={24} />
                  </div>
                </div>
                <h2 className="mb-1">{t('auth.register.title')}</h2>
                <p className="text-muted">{t('auth.register.subtitle')}</p>
              </div>
              {error && <Alert variant="danger">{error}</Alert>}
              <Form onSubmit={handleSubmit}>
                <Form.Group id="email" className="mb-3">
                  <Form.Label className="d-flex align-items-center">
                    <FaEnvelope className="me-2" /> {t('auth.register.email')}
                  </Form.Label>
                  <Form.Control 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required 
                  />
                </Form.Group>
                
                <Form.Group id="password" className="mb-3">
                  <Form.Label className="d-flex align-items-center">
                    <FaLock className="me-2" /> {t('auth.register.password')}
                  </Form.Label>
                  <Form.Control 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required 
                  />
                </Form.Group>
                
                <Form.Group id="confirm-password" className="mb-3">
                  <Form.Label className="d-flex align-items-center">
                    <FaLock className="me-2" /> {t('auth.register.confirmPassword')}
                  </Form.Label>
                  <Form.Control 
                    type="password" 
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required 
                  />
                </Form.Group>
                
                <Form.Group className="mb-4">
                  <Form.Check 
                    type="checkbox" 
                    label={
                      <span className="d-flex align-items-center">
                        <FaUserTie className="me-2" /> {t('auth.register.creator')}
                      </span>
                    }
                    checked={isCreator}
                    onChange={(e) => setIsCreator(e.target.checked)}
                  />
                </Form.Group>
                
                <Button 
                  disabled={loading} 
                  className="w-100 mb-3" 
                  type="submit"
                >
                  {t('auth.register.createAccount')}
                </Button>
                
                <div className="text-center">
                  <Button 
                    variant="outline-secondary" 
                    onClick={() => navigate('/login')}
                    className="d-flex align-items-center justify-content-center mx-auto"
                  >
                    <FaArrowLeft className="me-2" /> {t('auth.register.backToLogin')}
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

export default Register;