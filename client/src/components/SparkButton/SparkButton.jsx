import React from 'react';
import './SparkButton.css';

const SparkButton = ({ children, onClick, variant = 'primary', type = 'button', icon, disabled = false, className = '' }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`spark-button spark-button--${variant} ${className}`}
    >
      {icon && <span className="spark-button__icon">{icon}</span>}
      <span className="spark-button__text">{children}</span>
      <span className="spark-button__glow"></span>
    </button>
  );
};

export default SparkButton;
