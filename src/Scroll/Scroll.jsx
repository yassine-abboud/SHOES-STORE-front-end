import React, { useState, useEffect } from 'react';
import './Scroll.css';

const Scroll = () => {
  const [showButton, setShowButton] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >= 700) {
        setShowButton(true);
      } else {
        setShowButton(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [showButton]);


  const scrollToTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  };

  return (
    <>
      {showButton && (
        <button className="scroll-top" onClick={scrollToTop}>
          ↑ to Top
        </button>
      )}
    </>
  );
};

export default Scroll;

