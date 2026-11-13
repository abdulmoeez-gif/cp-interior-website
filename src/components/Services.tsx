"use client";

import React from "react";
import { serviceData } from "@/data/portfolioData";
import { Eyebrow, LinkButton, Icon } from "./CommonUI";

export function Services() {
  return (
    <section id="services" className="section services-section">
      <div className="container">
        <div className="section-heading split-heading">
          <div>
            <Eyebrow>Our Services</Eyebrow>
            <h2>What We Do</h2>
            <p>
              From creative concepts to precise fabrication and final installation, we provide a diverse range of production services tailored to your requirements.
            </p>
          </div>
          <LinkButton href="#contact" className="text-link">
            View All Services <Icon name="arrow" size={15} />
          </LinkButton>
        </div>
        <div className="services-grid">
          {serviceData.map(({ title, description, image, icon }) => (
            <article className="service-card" key={title}>
              <img src={image} alt={`${title} example`} />
              <div className="service-card-body">
                <span className="service-icon">{icon}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <a href="#contact" aria-label={`Enquire about ${title}`}>
                  <Icon name="arrow" size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
