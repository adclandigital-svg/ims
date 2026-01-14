"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import "./imsIntro.css";

gsap.registerPlugin(ScrollTrigger);

export default function IMSVideoSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    gsap.from(sectionRef.current, {
      opacity: 0,
      y: 40,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
      },
    });
  }, []);

  return (
    <section class="ims-video-section">
      <div class="ims-row">
        <div class="ims-left">
          <div class="ims-accent-line"></div>

          <h2>INSTITUTE OF MANAGEMENT  STUDIES – IMS NOIDA</h2>

          <p>
            IMS Noida is dedicated to empowering individuals and fostering
            excellence, inspiring impactful contributions through collaborative
            leadership and a supportive environment.
          </p>

          <p>
            The institute emphasizes experiential learning, innovation, and
            ethical values, enabling students to develop strong professional
            competencies along with personal growth. With modern infrastructure,
            industry-driven curriculum, and mentoring by experienced faculty,
            IMS Noida prepares students to meet the evolving global challenges
            with confidence and creativity.
          </p>

          <p>
            Through vibrant campus life, placement support, and holistic
            development initiatives, IMS Noida nurtures future leaders,
            entrepreneurs, and responsible citizens who create meaningful impact
            in society and the corporate world.
          </p>
        </div>

        <div class="ims-right ims-video-frame">
          <iframe
            src="https://www.youtube.com/embed/W6SfGTfNO-A?autoplay=1&mute=1&loop=1&playlist=W6SfGTfNO-A"
            title="IMS Noida"
            allow="autoplay; encrypted-media"
            allowfullscreen
          ></iframe>
        </div>
      </div>
    </section>
  );
}
