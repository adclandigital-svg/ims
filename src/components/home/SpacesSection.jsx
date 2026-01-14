"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

import "./spaces.css";

gsap.registerPlugin(ScrollTrigger);

export default function SpacesShowcase() {
  const [active, setActive] = useState(0);
  const imgRef = useRef(null);
  const contentRef = useRef(null);

  const items = [
    {
      title: "Computer Labs",
      img: "https://www.imsnoida.com/assets/img/ims-life/G5.jpg",
      desc: "Hands-on experience with modern computing facilities and advanced technology.",
    },
    {
      title: "Workshop",
      img: "https://www.imsnoida.com/assets/img/ims-life/14.jpg",
      desc: "Practical learning through tools, machinery, and real-world application spaces.",
    },
    {
      title: "Moot Court",
      img: "https://www.imsnoida.com/assets/img/moot.jpg",
      desc: "Realistic courtroom simulations that sharpen advocacy & legal reasoning skills.",
    },
    {
      title: "Robotic Labs",
      img: "https://www.imsnoida.com/assets/img/ims-life/15.jpg",
      desc: "A space for innovation, AI integration, and robotics experimentation.",
    },
  ];

  useEffect(() => {
    // entrance animation
    gsap.from(".showcase-wrapper", {
      opacity: 0,
      y: 60,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".showcase-wrapper",
        start: "top 80%",
      },
    });
  }, []);

  useEffect(() => {
    // animate image switch
    gsap.fromTo(
      imgRef.current,
      { opacity: 0, scale: 1.05 },
      { opacity: 1, scale: 1, duration: 0.6, ease: "power3.out" }
    );

    // animate text switch
    gsap.fromTo(
      contentRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }
    );
  }, [active]);

  return (
    <section className="showcase-section">
      <div className="showcase-heading">
        <h2>Environments Crafted For Achievement</h2>
        <p>
          Explore our signature academic spaces designed to inspire performance,
          creativity, and growth.
        </p>
      </div>

      <div className="showcase-wrapper">
        {/* LEFT — big display */}
        <div className="showcase-large">
          <div className="showcase-image" ref={imgRef}>
            <img src={items[active].img} alt={items[active].title} />
          </div>

          <div className="showcase-large-content" ref={contentRef}>
            <h3>{items[active].title}</h3>
            <p>{items[active].desc}</p>
          </div>
        </div>

        {/* RIGHT — selectable list */}
        <div className="showcase-list">
          {items.map((item, i) => (
            <div
              key={i}
              className={`showcase-card ${active === i ? "active" : ""}`}
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              <span>{i + 1}</span>
              <h4>{item.title}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
