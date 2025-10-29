import React from 'react';
import '../assets/css/ShimmerUI.css'; // Import the CSS file

const ShimmerUI = () => {
  return (
    <div className="shimmer-card-container">
      {[...Array(8)].map((_, index) => (
        <div key={index} className="shimmer-card">
          <div className="shimmer-card-image" />
          <div className="shimmer-card-title" />
          <div className="shimmer-card-description" />
        </div>
      ))}
    </div>
  );
};

export default ShimmerUI;