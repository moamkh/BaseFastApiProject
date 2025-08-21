import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Button, Container, Card, Alert, Row, Col } from 'react-bootstrap';
import { FaPlus, FaArrowLeft, FaCalendarAlt, FaGavel, FaGift, FaSave } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

function CreateTournament() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [rules, setRules] = useState(['']);
  const [prizes, setPrizes] = useState(['']);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleAddRule = () => {
    setRules([...rules, '']);
  };

  const handleRuleChange = (index, value) => {
    const newRules = [...rules];
    newRules[index] = value;
    setRules(newRules);
  };

  const handleRemoveRule = (index) => {
    if (rules.length > 1) {
      const newRules = [...rules];
      newRules.splice(index, 1);
      setRules(newRules);
    }
  };

  const handleAddPrize = () => {
    setPrizes([...prizes, '']);
  };

  const handlePrizeChange = (index, value) => {
    const newPrizes = [...prizes];
    newPrizes[index] = value;
    setPrizes(newPrizes);
  };

  const handleRemovePrize = (index) => {
    if (prizes.length > 1) {
      const newPrizes = [...prizes];
      newPrizes.splice(index, 1);
      setPrizes(newPrizes);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!name || !description || !startDate || !endDate) {
      return setError('Please fill in all required fields');
    }
    
    if (new Date(startDate) >= new Date(endDate)) {
      return setError('End date must be after start date');
    }
    
    try {
      setError('');
      setLoading(true);
      
      // In a real app, this would call an API to create the tournament
      console.log({
        name,
        description,
        startDate,
        endDate,
        rules: rules.filter(rule => rule.trim() !== ''),
        prizes: prizes.filter(prize => prize.trim() !== '')
      });
      
      // Redirect to home page after successful creation
      navigate('/');
    } catch (err) {
      setError('Failed to create tournament');
      console.error(err);
    }
    
    setLoading(false);
  };

  return (
    <Container className="py-4">
      <div className="d-flex align-items-center mb-4">
        <Button 
          variant="outline-secondary" 
          onClick={() => navigate('/')}
          className="me-3"
        >
          <FaArrowLeft className="me-2" /> {t('createTournament.back')}
        </Button>
        <h1 className="mb-0">{t('createTournament.title')}</h1>
      </div>
      
      <Row>
        <Col lg={8}>
          <Card>
            <Card.Body>
              {error && <Alert variant="danger">{error}</Alert>}
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-4">
                  <Form.Label>{t('createTournament.name')}</Form.Label>
                  <Form.Control 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required 
                    placeholder={t('createTournament.name')}
                  />
                </Form.Group>
                
                <Form.Group className="mb-4">
                  <Form.Label>{t('createTournament.description')}</Form.Label>
                  <Form.Control 
                    as="textarea" 
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required 
                    placeholder={t('createTournament.description')}
                  />
                </Form.Group>
                
                <Row className="mb-4">
                  <Col md={6}>
                    <Form.Label className="d-flex align-items-center">
                      <FaCalendarAlt className="me-2" /> {t('createTournament.startDate')}
                    </Form.Label>
                    <Form.Control 
                      type="datetime-local" 
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      required 
                    />
                  </Col>
                  <Col md={6}>
                    <Form.Label className="d-flex align-items-center">
                      <FaCalendarAlt className="me-2" /> {t('createTournament.endDate')}
                    </Form.Label>
                    <Form.Control 
                      type="datetime-local" 
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      required 
                    />
                  </Col>
                </Row>
                
                <Form.Group className="mb-4">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <Form.Label className="d-flex align-items-center mb-0">
                      <FaGavel className="me-2" /> {t('createTournament.rules')}
                    </Form.Label>
                    <Button variant="outline-primary" size="sm" onClick={handleAddRule}>
                      {t('createTournament.addRule')}
                    </Button>
                  </div>
                  {rules.map((rule, index) => (
                    <div key={index} className="d-flex mb-2">
                      <Form.Control 
                        type="text" 
                        value={rule}
                        onChange={(e) => handleRuleChange(index, e.target.value)}
                        placeholder={`${t('createTournament.rules')} ${index + 1}`}
                      />
                      <Button 
                        variant="outline-danger" 
                        className="ms-2" 
                        onClick={() => handleRemoveRule(index)}
                        disabled={rules.length === 1}
                      >
                        ×
                      </Button>
                    </div>
                  ))}
                </Form.Group>
                
                <Form.Group className="mb-4">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <Form.Label className="d-flex align-items-center mb-0">
                      <FaGift className="me-2" /> {t('createTournament.prizes')}
                    </Form.Label>
                    <Button variant="outline-primary" size="sm" onClick={handleAddPrize}>
                      {t('createTournament.addPrize')}
                    </Button>
                  </div>
                  {prizes.map((prize, index) => (
                    <div key={index} className="d-flex mb-2">
                      <Form.Control 
                        type="text" 
                        value={prize}
                        onChange={(e) => handlePrizeChange(index, e.target.value)}
                        placeholder={`${t('createTournament.prizes')} ${index + 1}`}
                      />
                      <Button 
                        variant="outline-danger" 
                        className="ms-2" 
                        onClick={() => handleRemovePrize(index)}
                        disabled={prizes.length === 1}
                      >
                        ×
                      </Button>
                    </div>
                  ))}
                </Form.Group>
                
                <Button 
                  disabled={loading} 
                  type="submit"
                  className="d-flex align-items-center"
                >
                  <FaSave className="me-2" /> {t('createTournament.create')}
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
        
        <Col lg={4}>
          <Card className="mb-4">
            <Card.Body>
              <h5 className="mb-3">{t('createTournament.tips.title')}</h5>
              <ul>
                {t('createTournament.tips.list', { returnObjects: true }).map((tip, index) => (
                  <li key={index}>{tip}</li>
                ))}
              </ul>
            </Card.Body>
          </Card>
          
          <Card>
            <Card.Body>
              <h5 className="mb-3">{t('createTournament.preview.title')}</h5>
              <div className="border rounded p-3 bg-dark">
                <h6>{name || t('createTournament.name')}</h6>
                <p className="text-muted small mb-2">
                  {description || t('createTournament.description')}
                </p>
                {startDate && (
                  <p className="small mb-1">
                    <strong>{t('createTournament.preview.start')}:</strong> {new Date(startDate).toLocaleString()}
                  </p>
                )}
                {endDate && (
                  <p className="small mb-0">
                    <strong>{t('createTournament.preview.end')}:</strong> {new Date(endDate).toLocaleString()}
                  </p>
                )}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default CreateTournament;