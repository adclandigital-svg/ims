"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import gsap from "gsap";
import "./navbar.css";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";
import { FaTimes } from "react-icons/fa";

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) {
      gsap.to(".sidebar", { x: 0, duration: 0.6, ease: "power4.out" });
      gsap.to(".overlay", { opacity: 1, duration: 0.4, pointerEvents: "auto" });
    } else {
      gsap.to(".sidebar", { x: -640, duration: 0.6, ease: "power4.in" });
      gsap.to(".overlay", { opacity: 0, duration: 0.4, pointerEvents: "none" });
    }
  }, [open]);

  // Hover animation for dropdowns
  const handleHoverOpen = (id) => {
    const el = document.getElementById(id);
    gsap.to(el, {
      maxHeight: el.scrollHeight,
      opacity: 1,
      duration: 0.35,
      ease: "power2.out",
      paddingTop: 6,
    });
  };

  const handleHoverClose = (id) => {
    const el = document.getElementById(id);
    gsap.to(el, {
      maxHeight: 0,
      opacity: 0,
      duration: 0.3,
      ease: "power2.in",
      paddingTop: 0,
    });
  };

  return (
    <header className="header">
      {/* Marquee */}
      <div className="marquee-bar">
        <img src="/main-logo-removebg-preview.png" />
        <img src="/naac.png" />

        <marquee>
          🎓 Admissions Open 2026 | IMS Noida | Apply Now for BBA, MBA, BCA,
          MCA, BAJMC, MAJMC | Scholarships Available | Visit www.imsnoida.com
        </marquee>
        <div className="social-icons">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaFacebookF />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedinIn />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaTwitter />
          </a>
        </div>
      </div>

      {/* Topbar */}
      <div className="topbar">
        <button className="menu-btn" onClick={() => setOpen(true)}>
          ☰ Menu
        </button>
        <div className="logo">
          <img src="https://www.imsnoida.com/assets/img/ims-logo.png" />
        </div>
        <div className="helpline-box" style={{ marginTop: "0px" }}>
          <p>Helpline: 18001039383</p>
        </div>
      </div>

      {/* Overlay */}
      <div className="overlay" onClick={() => setOpen(false)}></div>

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <h3>IMS Noida</h3>
          <button onClick={() => setOpen(false)}>
            <FaTimes size={20} />
          </button>
        </div>
        <hr />
        <ul className="sidebar-menu">
          {/* About */}
          <li
            onMouseEnter={() => handleHoverOpen("drop-about")}
            onMouseLeave={() => handleHoverClose("drop-about")}
          >
            <span className="parent-link">About ▾</span>
            <ul id="drop-about" className="dropdown-list">
              <li>
                <Link href="/overview">Overview</Link>
              </li>
              <li>
                <Link href="/awards">Awards</Link>
              </li>
              <li>
                <Link href="/life-at-ims-noida">Life At IMS Noida</Link>
              </li>
              <li>
                <Link href="/leadership">Message From Leadership</Link>
              </li>
              <li>
                <Link href="/anti-ragging-committee">
                  Anti Ragging Committee
                </Link>
              </li>
            </ul>
          </li>

          {/* Academics */}
          <li
            onMouseEnter={() => handleHoverOpen("drop-academics")}
            onMouseLeave={() => handleHoverClose("drop-academics")}
          >
            <span className="parent-link">Academics ▾</span>
            <ul id="drop-academics" className="dropdown-list">
              <li>
                <strong>Management Courses</strong>
              </li>
              <li>
                <Link href="/bba">BBA</Link>
              </li>
              <li>
                <Link href="/mba">MBA</Link>
              </li>
              <li>
                <strong>IT Courses</strong>
              </li>
              <li>
                <Link href="/bca">BCA</Link>
              </li>
              <li>
                <Link href="/mca">MCA</Link>
              </li>
              <li>
                <strong>Mass Communication</strong>
              </li>
              <li>
                <Link href="/bajmc">BAJMC</Link>
              </li>
              <li>
                <Link href="/majmc">MAJMC</Link>
              </li>
            </ul>
          </li>

          {/* Admissions */}
          <li
            onMouseEnter={() => handleHoverOpen("drop-admissions")}
            onMouseLeave={() => handleHoverClose("drop-admissions")}
          >
            <span className="parent-link">Admissions ▾</span>
            <ul id="drop-admissions" className="dropdown-list">
              <li>
                <Link href="/overview">Overview</Link>
              </li>
              <li>
                <Link href="/fees">Payment Procedure</Link>
              </li>
              <li>
                <Link href="/onlineregistration">Online Registration</Link>
              </li>
            </ul>
          </li>

          {/* Campus Life */}
          <li
            onMouseEnter={() => handleHoverOpen("drop-campus")}
            onMouseLeave={() => handleHoverClose("drop-campus")}
          >
            <span className="parent-link">Campus Life ▾</span>
            <ul id="drop-campus" className="dropdown-list">
              <li>
                <Link href="/life-at-ims-noida">Life At IMS Noida</Link>
              </li>
              <li>
                <Link href="/ims-gallery">Cultural Activities</Link>
              </li>
              <li>
                <Link href="/hostel">Hostel Facility</Link>
              </li>
              <li>
                <Link href="/anti-ragging-committee">Student Care Centre</Link>
              </li>
            </ul>
          </li>
          <li>
            <Link href="/iqac">IQAC</Link>
          </li>

          <li>
            <Link href="/contact">Contact Us</Link>
          </li>

          <hr />

          <li>
            <Link href="https://imsdia.com/" target="_blank">
              IMS DIA
            </Link>
          </li>
          <li>
            <Link href="/fees">Payment Procedure</Link>
          </li>
          <li>
            <Link href="https://forms.eduqfix.com/iomsioms/add" target="_blank">
              Pay Online
            </Link>
          </li>
          <li>
            <Link href="/career">Career</Link>
          </li>

          {/* <div className="helpline-box">
            <img src="https://www.imsnoida.com/assets/img/phone-icon.webp" />
            <p>Helpline: 18001039383</p>
          </div> */}
        </ul>
      </aside>
    </header>
  );
}
