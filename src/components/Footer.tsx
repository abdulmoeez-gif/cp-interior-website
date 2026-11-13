"use client";

import React from "react";
import { Logo } from "./CommonUI";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo inverse />
          <p>Ideas. Design. Build. Deliver.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#work">Our Work</a>
          <a href="#contact">Contact</a>
        </div>
        <div>
          <h4>Services</h4>
          <a href="#services">Exhibition Stalls</a>
          <a href="#services">Custom Furniture</a>
          <a href="#services">CNC &amp; Fabrication</a>
          <a href="#services">Printing &amp; Branding</a>
        </div>
        <div className="footer-contact">
          <h4>Contact</h4>
          <a href="tel:+923214312996">0321-4312996 / 0313-4312999</a>
          <a href="mailto:cp.interior786@gmail.com">cp.interior786@gmail.com</a>
          <p>
            Gulshan Haider Scheme KHS No. 160,
            <br />
            Phase No. 1, Harbanspura, Lahore.
          </p>
        </div>
        <div>
          <h4>Follow Us</h4>
          <div className="socials">
            <span>f</span>
            <span>ig</span>
            <span>in</span>
          </div>
          <a
            className="whatsapp-link"
            href="https://wa.me/923214312996"
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp Us →
          </a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2025 Creative Production INTERIOR. All rights reserved.</span>
        <span>Designed with passion, for your vision.</span>
      </div>
    </footer>
  );
}
