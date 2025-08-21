import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import TournamentCard from '../components/TournamentCard';
import { useAuth } from '../contexts/AuthContext';
import { FaPlus, FaFilter, FaSearch } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

function Home() {
  const [tournaments, setTournaments] = useState([]);
  const { isCreator } = useAuth();
  const { t } = useTranslation();

  useEffect(() => {
    // Mock data - in a real app, this would come from an API
    setTournaments([
      {
        id: 1,
        name: "Algorithm Challenge",
        description: "Test your algorithmic problem-solving skills in this exciting competition featuring dynamic programming and graph theory problems.",
        startDate: "2023-06-15",
        status: "upcoming",
        participants: 127
      },
      {
        id: 2,
        name: "Web Development Sprint",
        description: "Build a responsive web application from scratch in this time-limited challenge focused on React and Node.js.",
        startDate: "2023-06-20",
        status: "upcoming",
        participants: 85
      },
      {
        id: 3,
        name: "AI Coding Battle",
        description: "Compete in artificial intelligence and machine learning challenges including neural networks and data analysis.",
        startDate: "2023-06-10",
        status: "ongoing",
        participants: 203
      }
    ]);
  }, []);

  return (
    <Container className="py-4 home-page">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mb-0">{t('home.title')}</h1>
        <div className="d-flex">
          <div className="input-group me-2">
            <span className="input-group-text bg-dark border-secondary text-muted">
              <FaSearch />
            </span>
            <input 
              type="text" 
              className="form-control bg-dark border-secondary" 
              placeholder={t('home.searchPlaceholder')}
            />
          </div>
          <Button variant="outline-secondary" className="d-flex align-items-center me-2">
            <FaFilter className="me-2" /> {t('home.filter')}
          </Button>
          {isCreator && (
            <Button variant="primary" className="d-flex align-items-center">
              <FaPlus className="me-2" /> {t('home.createTournament')}
            </Button>
          )}
        </div>
      </div>
      
      <Row xs={1} md={2} lg={3} className="g-4">
        {tournaments.map(tournament => (
          <Col key={tournament.id}>
            <TournamentCard tournament={tournament} />
          </Col>
        ))}
      </Row>
      
      {tournaments.length === 0 && (
        <div className="text-center py-5">
          <h3 className="text-muted">{t('home.noTournaments')}</h3>
          <p className="text-muted">{t('home.checkBack')}</p>
        </div>
      )}
    </Container>
  );
}

export default Home;