import React from 'react';
import { motion } from 'framer-motion';
import './Hero.css';
import { BirdSVG, WavePatternSVG, BadgeIcon, MessageBubble, AppleIcon } from '../assets';

const Hero = () => {
  const birdVariants = {
    animate: {
      x: [0, 30, 0],
      y: [0, -20, 0],
      transition: {
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <div className="hero">
      {/* Background decorative elements */}
      <div className="hero-bg">
        <WavePatternSVG className="wave-svg" />
      </div>

      {/* Simple birds without bubbles */}
      <motion.div className="bird bird-1" variants={birdVariants} animate="animate">
        <BirdSVG />
      </motion.div>

      <motion.div className="bird bird-2" variants={birdVariants} animate="animate" style={{ animationDelay: '1s' }}>
        <BirdSVG />
      </motion.div>

      <motion.div className="bird bird-3" variants={birdVariants} animate="animate" style={{ animationDelay: '2s' }}>
        <BirdSVG />
      </motion.div>

      <motion.div className="bird bird-4" variants={birdVariants} animate="animate" style={{ animationDelay: '3s' }}>
        <BirdSVG />
      </motion.div>

      {/* Birds with message bubbles */}
      <motion.div className="bird bird-with-bubble bird-5" variants={birdVariants} animate="animate" style={{ animationDelay: '0.5s' }}>
        <MessageBubble size="large" />
        <BirdSVG />
      </motion.div>

      <motion.div className="bird bird-with-bubble bird-6" variants={birdVariants} animate="animate" style={{ animationDelay: '1.5s' }}>
        <MessageBubble size="small" />
        <BirdSVG />
      </motion.div>

      <motion.div className="bird bird-with-bubble bird-7" variants={birdVariants} animate="animate" style={{ animationDelay: '2.5s' }}>
        <MessageBubble size="medium" />
        <BirdSVG />
      </motion.div>

      <motion.div className="bird bird-with-bubble bird-8" variants={birdVariants} animate="animate" style={{ animationDelay: '3.5s' }}>
        <MessageBubble size="medium" />
        <BirdSVG />
      </motion.div>

      <motion.div className="bird bird-with-bubble bird-9" variants={birdVariants} animate="animate" style={{ animationDelay: '4s' }}>
        <MessageBubble size="medium" />
        <BirdSVG />
      </motion.div>

      <motion.div className="bird bird-with-bubble bird-10" variants={birdVariants} animate="animate" style={{ animationDelay: '4.5s' }}>
        <MessageBubble size="medium" />
        <BirdSVG />
      </motion.div>

      {/* Hero content */}
      <div className="hero-content">
        <motion.div
          className="badge"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="badge-icon">
            <BadgeIcon />
          </div>
          <span className="badge-text">#1 iMessage Automation Tool</span>
        </motion.div>

        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <span className="title-blue">iMessage Automation</span>
          <br />
          <span className="title-black">for Teams and AI</span>
          <br />
          <span className="title-black">Workflows.</span>
        </motion.h1>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          Coup lets you, your team, or AI workflows send iMessages directly from your phone number, running securely on your Mac or Mac Mini.
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <button className="btn-primary">
            Get Started
          </button>
          <button className="btn-secondary">
            <span className="apple-icon">
              <AppleIcon />
            </span>
            <span className="separator-line"></span>
            <span>Download the Mac app</span>
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.2 }}
      >
        <p>Scroll to learn more</p>
        <motion.div
          className="scroll-arrow"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16 5.33334V26.6667" stroke="#1D2026" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M10.6667 21.3333L16 26.6667L21.3333 21.3333" stroke="#1D2026" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Hero;
