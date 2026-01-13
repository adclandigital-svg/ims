"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import "./scholarship.css";

gsap.registerPlugin(ScrollTrigger);

export default function ScholarshipSection() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".sch-title", { y: 40, opacity: 0, duration: 0.9 });
      gsap.from(".sch-text", { y: 30, opacity: 0, duration: 1, delay: 0.1 });
      gsap.from(".sch-card", { opacity: 0, y: 40, stagger: 0.15 });
      gsap.from(".sch-amount", { scale: 0.9, opacity: 0, duration: 1 });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section className="aijet-section">
      <div className="aijet-image">
        <img src="https://www.imsnoida.com/assets/img/5cr.png" alt="" />
      </div>

      <div className="aijet-content">
        <h2>AIJET Scholarship Program</h2>
        <p>
          We offer the <strong>AIJET Scholarship</strong> to support exceptional
          and deserving students with financial assistance of up to{" "}
          <strong>₹7 Crore</strong>. This scholarship helps cover educational
          expenses and empowers students to pursue academic excellence,
          innovation, and future career growth.
        </p>

        <div className="aijet-highlights">
          <div className="highlight-box">
            <h3>₹7 Crore Fund</h3>
            <p>Total scholarship pool</p>
          </div>

          <div className="highlight-box">
            <h3>Merit Based</h3>
            <p>Awarded to top performers</p>
          </div>

          <div className="highlight-box">
            <h3>Career Growth</h3>
            <p>Support beyond academics</p>
          </div>
        </div>

        <button className="aijet-btn">Apply for Scholarship</button>
      </div>
    </section>
  );
}
