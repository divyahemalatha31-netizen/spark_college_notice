import React from 'react';
import { FiZap } from 'react-icons/fi';
import './Header.css';

const Header = ({ isAdmin, toggleAdmin }) => {
  return (
    <header className="header">
      <div className="container">
        <div className="header__content">
          <div className="header__logo">
            <FiZap className="header__logo-icon" />
            <div className="header__logo-text">
              <h1 className="gradient-text">SPARK</h1>
              <p className="header__subtitle">College Notice Board</p>
            </div>
          </div>

          <button onClick={toggleAdmin} className="header__admin-toggle">
            {isAdmin ? '👁️ View Mode' : '⚙️ Admin Mode'}
          </button>
        </div>
      </div>
      
      <div className="header__glow"></div>
    </header>
  );
};

export default Header;
