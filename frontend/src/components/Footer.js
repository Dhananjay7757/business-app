import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaLeaf } from 'react-icons/fa';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-section">
            <div className="footer-logo">
              <FaLeaf className="footer-icon" />
              <span>VegBiz India</span>
            </div>
            <p className="footer-description">
              Connecting vegetable markets across India with real-time pricing,
              efficient logistics, and data-driven insights.
            </p>
            <div className="social-links">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <FaGithub />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <FaLinkedin />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <FaTwitter />
              </a>
              <a href="mailto:contact@vegbiz.com" className="social-link">
                <FaEnvelope />
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><a href="/">Home</a></li>
              <li><a href="/prices">Price Comparison</a></li>
              <li><a href="/transport">Transport Calculator</a></li>
              <li><a href="/states">States Overview</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Resources</h4>
            <ul className="footer-links">
              <li><a href="#about">About Us</a></li>
              <li><a href="#api">API Documentation</a></li>
              <li><a href="#help">Help Center</a></li>
              <li><a href="#contact">Contact Support</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Legal</h4>
            <ul className="footer-links">
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
              <li><a href="#disclaimer">Disclaimer</a></li>
              <li><a href="#cookies">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">
            © {currentYear} VegBiz India. All rights reserved.
          </p>
          <p className="made-with">
            Made with ❤️ for Indian Farmers & Traders
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
