"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";

import "./alumni.css";

import {
  Autoplay
} from "swiper/modules";

export default function AlumniPlacementSection() {
  const students = [
    {
      name: "Rohit Sharma",
      company: "Google",
      image: "https://randomuser.me/api/portraits/men/11.jpg",
    },
    {
      name: "Priya Singh",
      company: "Amazon",
      image: "https://randomuser.me/api/portraits/women/21.jpg",
    },
    {
      name: "Amit Kumar",
      company: "TCS",
      image: "https://randomuser.me/api/portraits/men/31.jpg",
    },
    {
      name: "Sneha Patel",
      company: "Infosys",
      image: "https://randomuser.me/api/portraits/women/41.jpg",
    },
    {
      name: "Vikram Roy",
      company: "Accenture",
      image: "https://randomuser.me/api/portraits/men/51.jpg",
    },
    {
      name: "Anjali Verma",
      company: "Deloitte",
      image: "https://randomuser.me/api/portraits/women/61.jpg",
    },
    {
      name: "Aditya Jain",
      company: "Microsoft",
      image: "https://randomuser.me/api/portraits/men/71.jpg",
    },
    {
      name: "Neha Sharma",
      company: "Meta",
      image: "https://randomuser.me/api/portraits/women/81.jpg",
    },
  ];

  return (
    <section className="alumni-outer-section">
      <section className="alumni-section">
        <div className="alumni-header">
          <h2>
            Shape Your Future and Join{" "}
            <span className="shine-text">Accomplished Alumni</span>
          </h2>
          <p>Our alumni have secured placements in leading global companies.</p>
        </div>

        <Swiper
          modules={[Autoplay]} // ✅ Use the imported modules here
          spaceBetween={30}
          slidesPerView={4}
          loop={true}
          navigation={true}
          pagination={{ clickable: false }}
          autoplay={{ delay: 2500, disableOnInteraction: false }}
          breakpoints={{
            320: { slidesPerView: 1 },
            480: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
            1280: { slidesPerView: 5 },
          }}
        >
          {students.map((stu, i) => (
            <SwiperSlide key={i} className="alumni-slide">
              <div className="student-card creative">
                <div className="glow"></div>

                <img src={stu.image} alt={stu.name} />

                <h4>{stu.name}</h4>
                <p>{stu.company}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>
    </section>
  );
}
