import React, { useRef, useState, useEffect } from "react";
import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";
import { useGSAP } from "@gsap/react";
import { horizontalLoop } from "./horizontalLoop";
import "./Carousel.css";
import { getAllTopProducts } from "../../API/productService";

gsap.registerPlugin(Draggable);

const Carousel = () => {
  const containerRef = useRef();
  const loopRef = useRef();
  const [showOverflow, setShowOverflow] = useState(false);
  const [topProducts, setTopProducts] = useState([]);

  useEffect(() => {
    getAllTopProducts()
      .then(res => {
        setTopProducts(res.data);
      })
      .catch(err => console.error("Error:", err));
  }, []);

  useGSAP(() => {
    if (topProducts.length > 0) {
      const boxElements = gsap.utils.toArray(".box");
      loopRef.current = horizontalLoop(boxElements, {
        paused: true,
        draggable: true,
        center: true,
        onChange: (element) => {
          boxElements.forEach(el => el.classList.remove("active"));
          element.classList.add("active");
        }
      });
    }
  }, [topProducts]); // كنعاودو الحساب ملي كتوصل الداتا

  return (
    <div ref={containerRef} className="carousel-container">
      <div className="button-cont">
        <button className="nav-btn" onClick={() => loopRef.current.previous({ duration: 0.4 })}>{'←'}</button>
        <button className="nav-btn toggle" onClick={() => setShowOverflow(!showOverflow)}>
          {showOverflow ? "Hide" : "Show"} All
        </button>
        <button className="nav-btn" onClick={() => loopRef.current.next({ duration: 0.4 })}>{'→'}</button>
      </div>

      <div className={`wrapper ${showOverflow ? "show-overflow" : ""}`}>
        {topProducts.map((product, i) => (
          <div 
            key={product.id} 
            className="box" 
            onClick={() => loopRef.current.toIndex(i, { duration: 0.8 })}
          >
            <div className="box__inner">
              {/* ماركة الصباط باهتة فـ الخلفية */}
              <span className="card-bg-text">{product.brand}</span>
              
              <div className="card-img-container">
                {/* استعملت image_url اللي جاي من الداتا */}
                <img src={`${product.imageUrl}`} alt={product.name} />
              </div>

              <div className="card-info">
                <div className="card-header">
                  <h3>{product.name}</h3>
                  <span className="card-price">${product.price}DH</span>
                </div>
                <p className="card-desc">{product.description}</p>
                
                {/* الـ Button اللي طلبتي */}
                <button className="explore-btn">
                   Explore More 
                   <span className="arrow">→</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Carousel;