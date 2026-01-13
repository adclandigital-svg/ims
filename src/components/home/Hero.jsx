"use client";
import "./hero.css";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Hero() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      gsap.to(".aff-card img", {
        y: -8,
        repeat: -1,
        yoyo: true,
        duration: 2,
        ease: "sine.inOut",
      });

      ScrollTrigger.refresh();
    },
    { scope: sectionRef }
  );
  // useGSAP(() => {
  //   const cards = sectionRef.current.querySelectorAll(".aff-card");
  //   gsap.from(cards, {
  //     // opacity: 0,
  //     y: 60,
  //     scale: 0.9,
  //     duration: 0.7,
  //     stagger: 0.15,
  //     ease: "power3.out",
  //     scrollTrigger: {
  //       trigger: sectionRef.current,
  //       start: "top 85%",
  //       end: "bottom 60%",
  //       toggleActions: "play none none reverse",
  //       markers: true,
  //     },
  //   });
  // });
  return (
    <>
      <section className="hero">
        <video
          className="hero-video"
          src="https://www.imsnoida.com/assets/video/ims-video.mp4"
          autoPlay
          loop
          muted
          playsInline
          loading="lazy"
        />
      </section>
      <section ref={sectionRef} className="affiliation-section">
        <div className="affiliation-container">
          <div className="affiliation-header">
            <p className="tag">Our Proud Associations</p>
            <h2>
              Affiliations & <span>Accreditations</span>
            </h2>
            <p className="subtext">
              Recognized and accredited by leading academic and professional
              bodies.
            </p>
          </div>

          <div className="affiliation-grid">
            <div className="aff-card">
              <a
                href="https://www.aicte-india.org/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="https://upload.wikimedia.org/wikipedia/en/e/eb/All_India_Council_for_Technical_Education_logo.png"
                  alt="AICTE"
                />
              </a>
              <h4>AICTE Approved</h4>
            </div>

            <div className="aff-card">
              <a
                href="https://www.ugc.ac.in/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="https://www.hindustantimes.com/ht-img/img/2025/06/12/1600x900/The-UGC-directed-the-institutes-to-submit-their-an_1749711485581.png"
                  alt="UGC"
                />
              </a>
              <h4>UGC Recognized</h4>
            </div>

            <div className="aff-card">
              <a
                href="https://naac.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="https://soft.ac.in/pune/wp-content/uploads/2024/12/footer2.png"
                  alt="NAAC"
                />
              </a>
              <h4>NAAC Accredited</h4>
            </div>

            <div className="aff-card">
              <a
                href="https://aktu.ac.in/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="https://upload.wikimedia.org/wikipedia/en/9/98/Dr._A.P.J._Abdul_Kalam_Technical_University_logo.png"
                  alt="AKTU"
                />
              </a>
              <h4>Affiliated to AKTU</h4>
            </div>

            <div className="aff-card">
              <a
                href="https://upload.wikimedia.org/wikipedia/en/6/6e/Logo_of_Bar_Council_of_India.png"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="https://ik.imagekit.io/syustaging/SYU_PREPROD/Logo_m1pggg-bk.webp?tr=w-3840"
                  alt="CCSU"
                />
              </a>
              <h4>Affiliated to CCSU</h4>
            </div>

            <div className="aff-card">
              <a
                href="https://www.barcouncilofindia.org/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="https://upload.wikimedia.org/wikipedia/en/6/6e/Logo_of_Bar_Council_of_India.png"
                  alt="Bar Council of India"
                />
              </a>
              <h4>Approved by Bar Council of India</h4>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
