import React, { useState, useEffect } from 'react';
import { getAllSectionsWithCategories } from '../API/sectionService';
import './Nav.css';

const Navbar = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [sections, setSections] = useState([]); // سمية الـ state خاصها تكون بحال لي فـ الـ map

  useEffect(() => {
    getAllSectionsWithCategories()
      .then(res => {
        console.log("Sections Data:", res.data);
        setSections(res.data); 
      })
      .catch(err => console.error("Error loading menu:", err));
  }, []);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo"><a href="/"><span><img src='logo_nav-removebg-preview.png' className='img-logo' alt="Logo" /></span></a></div>
        <ul className="nav-links">
          <li><a href="/">HOME</a></li>
          
          <li 
            className="dropdown" 
            onMouseEnter={() => setShowDropdown(true)}
            onMouseLeave={() => setShowDropdown(false)}
          >
            <a href="/category" className="dropdown-btn">CATEGORIES▾</a>
            
            {showDropdown && sections.length > 0 && (
              <div className="mega-menu">
                {/* دابا كانديرو loop على الـ sections لي جاو من الباك */}
                {sections.map(section => (
                  <div key={section.id} className="mega-column">
                    <h3 className="section-title">{section.name}</h3>
                    <ul>
                      {/* كل section ديجا عندها الـ categories ديالها وسطها */}
                      {section.categories && section.categories.map(cat => (
                        <li key={cat.id}>
                          <a href={`/category/${cat.id}`}>{cat.name}</a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </li>

          <li><a href="/about">ABOUT</a></li>
          <li><a href="/contact">CONTACT</a></li>
          <li><input type="text" placeholder="Search" required /></li>
        </ul>

        <div className="nav-actions">
          <div className="customer-section">
            <a href="#" className="nav-btn-outline">SIGN IN or CREATE ACCOUNT</a>
          </div>
          <div className="cart-container">
            <span className="cart-icon"><img src='card-icon.png' alt="Cart" /></span>
            <span className="cart-count">0</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;