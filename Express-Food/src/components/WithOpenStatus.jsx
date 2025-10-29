import React from 'react';
import '../assets/css/Card.css';

const WithOpenStatus = (WrappedCard) => {
  const EnhancedCard = ({ isOpen, ...props }) => {
    return (
      <div className="card-wrapper">
        {isOpen && (
          <label className="open-badge">
            OPEN NOW
          </label>
        )}
        <WrappedCard {...props} />
       
      </div>
    );
  };
  
  return EnhancedCard;
};

export default WithOpenStatus;