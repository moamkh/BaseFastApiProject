import React from 'react';
import { Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaCalendarAlt, FaUsers, FaTrophy } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

function TournamentCard({ tournament }) {
  const { t } = useTranslation();

  return (
    <Card className="tournament-card h-100 shadow-sm">
      <Card.Body className="d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <Card.Title className="text-truncate">{tournament.name}</Card.Title>
          <Badge bg={tournament.status === 'upcoming' ? 'primary' : 'success'} className="ms-2">
            {tournament.status}
          </Badge>
        </div>
        <Card.Subtitle className="mb-3 d-flex align-items-center text-muted">
          <FaCalendarAlt className="me-2" />
          {new Date(tournament.startDate).toLocaleDateString()}
        </Card.Subtitle>
        <Card.Text className="flex-grow-1">
          {tournament.description.substring(0, 100)}...
        </Card.Text>
        <div className="d-flex justify-content-between align-items-center mt-3">
          <div className="d-flex align-items-center text-muted">
            <FaUsers className="me-2" />
            <span>{tournament.participants || 0} {t('tournament.participants')}</span>
          </div>
          <Button as={Link} to={`/tournament/${tournament.id}`} variant="primary" className="d-flex align-items-center">
            <FaTrophy className="me-2" /> {t('tournament.view')}
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default TournamentCard;