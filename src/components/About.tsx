"use client";

import React from "react";
import { photos, benefits } from "@/data/portfolioData";
import { Eyebrow, LinkButton, Icon } from "./CommonUI";

const leadershipMessage = {
  heading: "A Message from Our Leadership",
  message: "Our leadership message will appear here. Add the approved message in src/components/About.tsx when it is ready.",
  portrait: "/assets/ceo-portrait.jpg",
};

export function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container about-grid">
        <img className="about-image" src={photos.reception} alt="Modern custom reception and interior installation" />
        <div className="about-copy">
          <Eyebrow>About Us</Eyebrow>
          <h2>Creative Thinking.<br />Precise Execution.</h2>
          <p>Creative Production INTERIOR brings creative ideas and practical production expertise together to create custom setups, exhibition spaces, furniture, fabrication work, and branded visual experiences. From concept development to fabrication and installation, our focus is on delivering solutions aligned with each project's requirements.</p>
          <div className="feature-row">
            {["Creative Design", "Quality Craftsmanship", "Thoughtful Execution"].map((item) => (
              <span key={item}><i><Icon name="check" size={15} /></i>{item}</span>
            ))}
          </div>
          <LinkButton href="#contact" className="text-link">Discover Our Company <Icon name="arrow" size={15} /></LinkButton>
        </div>
        <aside className="why-panel">
          <h3>Why Choose Us</h3>
          {benefits.map(([title, copy]) => <div className="benefit" key={title}><i>◇</i><div><h4>{title}</h4><p>{copy}</p></div></div>)}
        </aside>
      </div>
      <div className="container leadership-message">
        <img src={leadershipMessage.portrait} alt="Portrait of company leadership" onError={(event) => { event.currentTarget.style.visibility = "hidden"; }} />
        <div><Eyebrow>Leadership</Eyebrow><h2>{leadershipMessage.heading}</h2><p>{leadershipMessage.message}</p></div>
      </div>
    </section>
  );
}
