// src/Player.js
import React from "react";
import { Card, Badge } from "react-bootstrap";

const Player = ({
  name = "Unknown Player",
  team = "Unknown Team",
  nationality = "Unknown",
  jerseyNumber = 0,
  age = "N/A",
  image = "https://via.placeholder.com/150",
}) => {
  const cardStyle = {
    width: "18rem",
    margin: "10px",
    textAlign: "center",
    boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
    transition: "transform 0.3s",
    cursor: "pointer",
  };

  return (
    <Card
      style={cardStyle}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      <Card.Img variant="top" src={image} alt={name} />
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>
          <strong>Team:</strong> {team} <br />
          <strong>Nationality:</strong> {nationality} <br />
          <strong>Jersey Number:</strong>{" "}
          <Badge bg="primary">{jerseyNumber}</Badge> <br />
          <strong>Age:</strong> <Badge bg="success">{age}</Badge>
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

export default Player;
