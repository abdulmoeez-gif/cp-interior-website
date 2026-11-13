"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Eyebrow } from "./CommonUI";

type Testimonial = {
  quote: string;
  client: string;
  company: string;
};

// Add verified client feedback here. The carousel automatically enables
// navigation and timed rotation when at least two testimonials are available.
const testimonials: Testimonial[] = [
  {
    quote: "This is a placeholder for client feedback. Add a genuine client testimonial here.",
    client: "Client feedback",
    company: "CP INTERIOR",
  },
];

const AUTOPLAY_INTERVAL = 5000;

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const hasMultiple = testimonials.length > 1;

  const goTo = useCallback((index: number) => {
    setActiveIndex((index + testimonials.length) % testimonials.length);
  }, []);

  const previous = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);
  const next = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);

  useEffect(() => {
    if (!hasMultiple || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, AUTOPLAY_INTERVAL);
    return () => window.clearInterval(timer);
  }, [hasMultiple, isPaused]);

  const testimonial = testimonials[activeIndex];

  return (
    <section
      id="testimonials"
      className="section testimonial-section"
      aria-label="Client testimonials"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
    >
      <div className="container testimonial-grid">
        <div className="section-heading">
          <Eyebrow>Testimonials</Eyebrow>
          <h2>What Our Clients Say</h2>
          <p>
            We value our clients and their trust in us. Here's what some of them have to say about working with CP Interior.
          </p>
        </div>

        <div className="testimonial-stage" aria-live="polite" aria-atomic="true">
          <blockquote key={activeIndex} className="testimonial-card">
            <b aria-hidden="true">“</b>
            <p>{testimonial.quote}</p>
            <cite>
              — {testimonial.client}
              <br />
              <span>{testimonial.company}</span>
            </cite>
          </blockquote>
          {hasMultiple && (
            <div className="testimonial-pagination" aria-label="Choose a testimonial">
              {testimonials.map((item, index) => (
                <button
                  key={`${item.client}-${index}`}
                  type="button"
                  className={index === activeIndex ? "testimonial-dot testimonial-dot--active" : "testimonial-dot"}
                  aria-label={`Show testimonial ${index + 1}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                  onClick={() => goTo(index)}
                />
              ))}
            </div>
          )}
        </div>

        <div className="testimonial-controls" aria-label="Testimonial controls">
          <button type="button" aria-label="Previous testimonial" onClick={previous} disabled={!hasMultiple}>←</button>
          <button type="button" aria-label="Next testimonial" onClick={next} disabled={!hasMultiple}>→</button>
        </div>
      </div>
    </section>
  );
}
