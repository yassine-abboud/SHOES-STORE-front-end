import React, { useRef } from 'react';
import Scroll from '../Scroll/Scroll';
import Nav from '../Nav/Nav';
import './Home.css';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Carousel from './Draggable-slide/Carousel';

// تسجيل الـ Plugins برا الـ Component أحسن
gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

const Home = () => {
  const mainRef = useRef(); // الـ Ref الأساسي

  useGSAP(() => {
    // 1. تفعيل السموتر هو الأول
    ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 2.5,
      effects: true,
    });

    // 2. أنيميشن الصباط
    const tl = gsap.timeline();
    gsap.set(".img-wrapper2", { xPercent: -45, yPercent: -60 });

tl.from(".img-wrapper2", {
    y: 300, // كيجي من التحت
    opacity: 0,
    rotation: 50,
    duration: 1.8,
    ease: "power3.out",
    scale: 0.6
  });

  // 3. الحركة الطفوية (استعمل yPercent باش ما يهربش)
  gsap.to(".img-wrapper2", {
    yPercent: -55, // كيتحرك غير بـ 5% من الطول ديالو (حركة خفيفة)
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true,
    duration: 2,
  });

  }, { scope: mainRef }); // الـ scope هنا هو اللي جامع كلشي

  return (
    <div id="smooth-wrapper" ref={mainRef}>
      
      {/* 💡 نصيحة: أي حاجة Fixed بحال الـ Nav من الأحسن تخرجها برا smooth-content إلا بغيتيها تبقى ديما الفوق */}
      <Nav /> 

      <div id="smooth-content">
          
          <div className="home-wrapper">
            <img src='home-wrapper.png' className='img-wrapper' alt="background" />
            
            <div className="main-content">
               {/* النص هنا */}
            </div>

            <div className="part1">
              <img src='Nike-Photoroom.png' className='img-wrapper2' alt="shoe"/>
            </div>
          </div>

          <div className="part2">
            <section className="section2">
              <h2 className="section-title">NEW COLLECTION</h2>
              <Carousel />
            </section>
          </div>

          <div className="part3">

          </div>

          <Scroll />
      </div>
    </div>
  );
};

export default Home;