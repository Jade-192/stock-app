import React from 'react';
import { useNavigate } from 'react-router-dom';

const Card = ({ symbol }) => {
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate(`/stocks/${symbol}`, { state: symbol });
  };

  return (
    <div className="card">
      <div className="card_body">
        <h2 className="card_title">{symbol}</h2>
      </div>
      <button className="card_btn" onClick={handleNavigate}>
        View Details
      </button>
    </div>
  );
};

export default Card;