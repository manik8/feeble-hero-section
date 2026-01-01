import React from 'react';
import { motion } from 'framer-motion';
import './Header.css';
import { LogoIcon } from '../assets';

const Header = () => {
  return (
    <motion.header 
      className="header"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="header-container">
        <div className="logo">
          <LogoIcon />
          <span className="logo-text">coup.</span>
        </div>
        
        <nav className="nav-menu">
          <a href="#how-it-works" className="nav-link">How it Works</a>
          <a href="#pricing" className="nav-link">Pricing</a>
          <a href="#use-case" className="nav-link">Use Case</a>
          <a href="#faq" className="nav-link">FAQ</a>
        </nav>

        <button className="contact-btn">
          Contact Sales
        </button>
      </div>
    </motion.header>
  );
};

export default Header;
