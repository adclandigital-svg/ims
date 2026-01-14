"use client";
import "./WhyChooseIMS.css"; // Global CSS
import { useState, useEffect, useRef } from "react";
import { FaCertificate, FaTree, FaBriefcase, FaMoneyBillWave, FaWifi, FaUserGraduate } from 'react-icons/fa';
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function WhyChooseIMS() {
  const images = [
    "https://www.imsnoida.com/assets/img/event/fm.jpg", // Placeholder, replace with actual
    "https://www.imsnoida.com/assets/img/event/kb.jpg",
    "https://www.imsnoida.com/assets/img/event/fm1.jpg",
    "https://www.imsnoida.com/assets/img/event/sm.jpg",
    "https://www.imsnoida.com/assets/img/event/sm1.jpg",
    "https://www.imsnoida.com/assets/img/event/sm2.jpg"
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const facilitiesRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // 5 seconds

    return () => clearInterval(interval);
  }, [images.length]);

  useGSAP(() => {
    gsap.from(".facility-box", {
      opacity: 0,
      y: 50,
      duration: 0.8,
      stagger: 0.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: facilitiesRef.current,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse",
      },
    });
  }, { scope: facilitiesRef });

  return (
    <section className="why-choose-ims">
      <div className="container">
        <div className="facilities" ref={facilitiesRef}>
          <h2>Why Choose IMS Noida</h2>
          <div className="facilities-grid">
            <div className="facility-box">
              <FaCertificate className="icon" />
              <p>NAAC A+ Institute</p>
            </div>
            <div className="facility-box">
              <FaTree className="icon" />
              <p>Lush Green Campus</p>
            </div>
            <div className="facility-box">
              <FaBriefcase className="icon" />
              <p>100% Assured Placements</p>
            </div>
            <div className="facility-box">
              <FaMoneyBillWave className="icon" />
              <p>Scholarships upto 100%</p>
            </div>
            <div className="facility-box">
              <FaWifi className="icon" />
              <p>Fully WiFi Enabled Campus</p>
            </div>
            <div className="facility-box">
              <FaUserGraduate className="icon" />
              <p>Experienced Faculty</p>
            </div>
          </div>
        </div>
        <div className="image-slider">
          <img src={images[currentImageIndex]} alt="IMS Noida Facilities" />
        </div>
      </div>
    </section>
  );
}
