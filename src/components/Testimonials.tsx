"use client";

import React from "react";
import { Eyebrow, Button } from "./CommonUI";

export function Testimonials() {
  return (
    <section id="testimonials" className="section testimonial-section">
      <div className="container testimonial-grid">
        <div className="section-heading">
          <Eyebrow>Testimonials</Eyebrow>
          <h2>What Our Clients Say</h2>
          <p>
            We value our clients and their trust in us. Here's what some of them have to say about working with CP Interior.
          </p>
        </div>
        <blockquote>
          <b>“</b>
          <p>
            This is a placeholder for client feedback. You can add genuine testimonials here once available.
          </p>
          <cite>
            — Client Name
            <br />
            <span>Company Name</span>
          </cite>
          <div className="dots">
            <i />
            <i />
            <i />
          </div>
        </blockquote>
        <div className="testimonial-controls">
          <Button ariaLabel="Previous testimonial">←</Button>
          <Button ariaLabel="Next testimonial">→</Button>
        </div>
      </div>
    </section>
  );
}
