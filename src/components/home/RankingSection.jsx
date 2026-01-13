"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "./ranking.css";

gsap.registerPlugin(ScrollTrigger);

export default function RankingSection() {
  const sectionRef = useRef(null);

  const stats = [
    { value: 700, label: "Recruiters" },
    { value: 34, label: "Highest Package (LPA)" },
    { value: 7, label: "Cr Scholarship" },
    { value: 12000, label: "Placement Offers" },
  ];

  const awards = [
    "https://www.imsnoida.com/assets/img/ranking/01.png",
    "https://www.imsnoida.com/assets/img/ranking/02.png",
    "https://www.imsnoida.com/assets/img/ranking/03.png",
    "https://www.imsnoida.com/assets/img/ranking/04.png",
    "https://www.imsnoida.com/assets/img/ranking/05.png",
    "https://www.imsnoida.com/assets/img/ranking/06.png",
    "https://www.imsnoida.com/assets/img/ranking/07.png",
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading Animation
      gsap.from(".ranking-text h2", {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".ranking-text", start: "top 80%" },
      });

      gsap.from(".ranking-text p", {
        y: 40,
        opacity: 0,
        duration: 1,
        delay: 0.2,
        scrollTrigger: { trigger: ".ranking-text", start: "top 80%" },
      });

      // Stats Cards Animation + Counter
      gsap.utils.toArray(".stat-card").forEach((card, i) => {
        gsap.from(card, {
          y: 50,
          opacity: 0,
          duration: 0.8,
          delay: i * 0.2,
          scrollTrigger: { trigger: card, start: "top 85%" },
        });

        // Counter Animation
        const value = stats[i].value;
        const counter = { val: 0 };
        gsap.to(counter, {
          val: value,
          duration: 2,
          delay: 0.5,
          onUpdate: () => {
            card.querySelector("h3").innerText = counter.val.toLocaleString();
          },
          scrollTrigger: { trigger: card, start: "top 85%" },
        });
      });

      // Awards Animation
      gsap.from(".award-card", {
        scale: 0.8,
        opacity: 0,
        stagger: 0.15,
        duration: 0.6,
        ease: "back.out(1.7)",
        scrollTrigger: { trigger: ".awards-wrapper", start: "top 85%" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="ranking-section creative">
      {/* Floating Shapes */}
      <div className="floating-shape shape1"></div>
      <div className="floating-shape shape2"></div>

      <div className="ranking-container">
        {/* Left Text + Stats */}
        <div className="ranking-text">
          <h2>Promoting Innovation & Excellence</h2>
          <p>
            IMS Noida empowers students with a culture of innovation,
            entrepreneurship, and academic excellence. Our ecosystem connects
            learners with top professors and industry experts.
          </p>

          <div className="stats-wrapper">
            {stats.map((stat, i) => (
              <div key={i} className="stat-card">
                <h3>0</h3>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Awards Carousel */}
        <div className="awards-wrapper">
          <Swiper
            modules={[Autoplay]}
            spaceBetween={0} // No gap between slides
            slidesPerView={1} // Single slide visible
            loop={true}
            autoplay={{ delay: 2000, disableOnInteraction: false }}
            style={{ width: "100%", height: "100%",backgroundColor:"transparent" }} // Full container
          >
            {awards.map((img, i) => (
              <SwiperSlide
                key={i}
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <div
                  className="award-card"
                  style={{ width: "100%", height: "100%" }}
                >
                  <img
                    src={img}
                    alt={`Award ${i + 1}`}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                    }}
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
