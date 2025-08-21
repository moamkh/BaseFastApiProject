import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Card, Button, Badge, Row, Col } from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';
import { FaCalendarAlt, FaUserAlt, FaList, FaGavel, FaGift, FaCode, FaCheck, FaUsers } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

function TournamentDetail() {
  const { id } = useParams();
  const [tournament, setTournament] = useState(null);
  const [registered, setRegistered] = useState(false);
  const { currentUser } = useAuth();
  const { t } = useTranslation();

  useEffect(() => {
    // Mock data - in a real app, this would come from an API
    setTournament({
      id: id,
      name: "Algorithm Challenge",
      description: "Test your algorithmic problem-solving skills in this exciting competition. Participants will face a series of algorithmic challenges of increasing difficulty.",
      startDate: "2023-06-15T09:00:00",
      endDate: "2023-06-20T18:00:00",
      status: "upcoming",
      rules: [
        "Participants must work individually",
        "All solutions must be original work",
        "Any programming language is allowed",
        "Solutions will be evaluated for correctness and efficiency",
        "Plagiarism will result in immediate disqualification"
      ],
      prizes: [
        "1st Place: $1000 + Premium Subscription",
        "2nd Place: $500 + Premium Subscription",
        "3rd Place: $250 + Premium Subscription"
      ],
      creator: "CodeMaster",
      participants: 127,
      problems: [
        { id: 1, title: "Dynamic Programming Challenge", difficulty: "Medium" },
        { id: 2, title: "Graph Theory Problem", difficulty: "Hard" },
        { id: 3, title: "String Manipulation", difficulty: "Easy" }
      ]
    });
  }, [id]);

  const handleRegister = () => {
    if (currentUser) {
      setRegistered(true);
      // In a real app, this would call an API to register the user
    }
  };

  if (!tournament) {
    return <div className="text-center py-5">Loading tournament details...</div>;
  }

  return (
    <Container className="py-4 tournament-detail">
      <Card className="mb-4">
        <Card.Body>
          <div className="d-flex justify-content-between align-items-start mb-3">
            <div>
              <Card.Title as="h1">{tournament.name}</Card.Title>
              <Card.Subtitle className="mb-2 text-muted d-flex align-items-center">
                <FaUserAlt className="me-2" /> {t('tournament.createdBy')} {tournament.creator}
              </Card.Subtitle>
            </div>
            <Badge bg={tournament.status === 'upcoming' ? 'primary' : 'success'} className="fs-6">
              {tournament.status}
            </Badge>
          </div>
          
          <Card.Text className="mb-4">
            {tournament.description}
          </Card.Text>
          
          <Row className="mb-4">
            <Col md={6}>
              <h5 className="d-flex align-items-center">
                <FaCalendarAlt className="me-2" /> {t('tournament.startDate')}
              </h5>
              <p>{new Date(tournament.startDate).toLocaleString()}</p>
            </Col>
            <Col md={6}>
              <h5 className="d-flex align-items-center">
                <FaCalendarAlt className="me-2" /> {t('tournament.endDate')}
              </h5>
              <p>{new Date(tournament.endDate).toLocaleString()}</p>
            </Col>
          </Row>
          
          <Row className="mb-4">
            <Col md={6}>
              <h5 className="d-flex align-items-center">
                <FaGavel className="me-2" /> {t('tournament.rules')}
              </h5>
              <ul>
                {tournament.rules.map((rule, index) => (
                  <li key={index}>{rule}</li>
                ))}
              </ul>
            </Col>
            <Col md={6}>
              <h5 className="d-flex align-items-center">
                <FaGift className="me-2" /> {t('tournament.prizes')}
              </h5>
              <ul>
                {tournament.prizes.map((prize, index) => (
                  <li key={index}>{prize}</li>
                ))}
              </ul>
            </Col>
          </Row>
          
          <h5 className="d-flex align-items-center mb-3">
            <FaList className="me-2" /> {t('tournament.problems')}
          </h5>
          <Card className="mb-4 bg-dark border-secondary">
            <Card.Body>
              {tournament.problems.map(problem => (
                <div key={problem.id} className="d-flex justify-content-between align-items-center mb-3 pb-3 border-bottom border-secondary">
                  <div>
                    <h6 className="mb-1">{problem.title}</h6>
                    <Badge bg={problem.difficulty === 'Easy' ? 'success' : problem.difficulty === 'Medium' ? 'warning' : 'danger'}>
                      {problem.difficulty}
                    </Badge>
                  </div>
                  <Button variant="outline-primary" size="sm" disabled={!registered && !currentUser}>
                    <FaCode className="me-2" /> {t('tournament.solve')}
                  </Button>
                </div>
              ))}
            </Card.Body>
          </Card>
          
          <div className="d-flex justify-content-between">
            {currentUser ? (
              registered ? (
                <Button variant="success" disabled className="d-flex align-items-center">
                  <FaCheck className="me-2" /> {t('tournament.registered')}
                </Button>
              ) : (
                <Button variant="primary" onClick={handleRegister} className="d-flex align-items-center">
                  {t('tournament.register')}
                </Button>
              )
            ) : (
              <Button variant="outline-primary" disabled className="d-flex align-items-center">
                {t('tournament.loginToRegister')}
              </Button>
            )}
            <div className="d-flex align-items-center text-muted">
              <FaUsers className="me-2" />
              <span>{tournament.participants} {t('tournament.participants')}</span>
            </div>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default TournamentDetail;