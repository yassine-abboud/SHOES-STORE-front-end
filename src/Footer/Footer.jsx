import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';
const Footer = () => {
  return (
 <footer className="footer">
      <div className="footer-content">
        <div className="footer-section-about">
          <h2>Empires   <span>Legacy</span></h2>
          <hr className='span1'></hr>
          <p>
          Thank you for visiting Pharaohs Legacy. May the wisdom of the ancients guide your journey through history and mystery.

          </p>
        </div>
        <div className="footer-section-links">
          <h2>Links:</h2>
          <hr className='span2'></hr>
          <ul className='footer-links'>
            <li><a href="/" className='footer-li'>Home</a></li>
            <li className='drop-parent'>
            <p className='footer-li'><a>Histories</a></p>
            <ul className='drop'>
            <li><Link to='/the-pharahos' >the pharaohs</Link></li>
            <li><Link to='/the-roman-empire'>the roman empire</Link></li>
            </ul>
            </li>
        <li><Link to="/About" className='footer-li'>About</Link></li>
        <li><Link to="/ContactUs" className='footer-li'>Contact</Link></li>
          </ul>
        </div>
        <div className="footer-section-social">
          <h2>contact-us:</h2>
          <hr className='span3'></hr>
          <ul className="social-links">
            <li><a href="https://github.com/projects?query=is%3Aopen+creator%3A%40me"><img src='https://cdn-icons-png.flaticon.com/128/2111/2111432.png' alt='GitHub logo'></img></a></li>
            <li><a href="https://wa.me/212772930414"><img src='./whatsapp.png' alt='whatsapp'></img></a></li>
            <li><a href="https://www.instagram.com/ys.abboud/"><img src='./instagram.png' alt='Instagram logo'></img></a></li>
            <li><a href="https://mail.google.com/mail/u/0/#inbox?compose=GTvVlcSGLPkRnBCHszHSfNnQCkDtCKsWsxTpZpPrHpzMSCPCvRbgWkDhLPzCxNFkjvMVgfVnVLVCQ"><img src='https://static.vecteezy.com/system/resources/previews/016/716/465/non_2x/gmail-icon-free-png.png' alt='GMAIL logo' id='gmail'></img></a></li>
          </ul>
        </div>
      </div>
      <div className="hr-line">
        <hr></hr>
      </div>
        <div className="footer-bottom">
        <p>&copy; 2025 THE EMPIRES LEGACY. All rights reserved.</p>
      </div>
 </footer>
  );
}

export default Footer;
