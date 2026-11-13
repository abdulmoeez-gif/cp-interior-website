"use client";

import React from "react";
import { serviceData } from "@/data/portfolioData";
import { Eyebrow, LinkButton, Icon } from "./CommonUI";

export function Services() {
  return (
    <section id="services" className="section services-section">
      <div className="container">
        <div className="section-heading split-heading">
          <div><Eyebrow>Our Services</Eyebrow><h2>What We Do</h2>
            <p>From creative concepts to precise fabrication and final installation, we provide a diverse range of production services tailored to your requirements.</p>
          </div>
          <LinkButton href="#contact" className="text-link">View All Services <Icon name="arrow" size={15} /></LinkButton>
        </div>
        <div className="services-grid">
          {serviceData.map(({ title, description, image }) => (
            <article className="service-card" key={title} tabIndex={0} aria-label={`${title}: ${description}`}>
              <div className="service-card-flipper">
                <div className="service-card-front">
                  <img src={image} alt="" />
                  <div className="service-card-overlay"><h3>What We Do</h3></div>
                </div>
                <div className="service-card-back">
                  <span className="service-card-kicker">CP INTERIOR</span>
                  <h3>{title}</h3><p>{description}</p>
                  <a href="#contact" aria-label={`Enquire about ${title}`}>Enquire <Icon name="arrow" size={15} /></a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
