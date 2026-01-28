import React from 'react';

interface CardProps {
  children: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ children }) => {
  const cardStyle = {
    border: '2px solid #333',
    borderRadius: '8px',
    padding: '16px',
    margin: '10px 0',
  };

  return <div style={cardStyle}>{children}</div>;
};

export default Card;