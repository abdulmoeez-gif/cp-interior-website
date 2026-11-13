"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Eyebrow } from "./CommonUI";

type Testimonial = {
  quote: string;
  client: string;
  company: string;
};

// Illustrative drafts only. Replace with real, approved client feedback
// and attribution before publishing them as genuine testimonials.
const testimonials: Testimonial[] = [
  {
    quote: "The team understood our vision from the beginning and turned it into a polished, eye-catching space. The attention to detail made all the difference.",
    client: "Illustrative sample",
    company: "Replace with approved client attribution",
  },
  {
    quote: "From the initial concept to the final installation, the process felt organised and professional. The finished setup made a strong impression.",
    client: "Illustrative sample",
    company: "Replace with approved client attribution",
  },
  {
    quote: "We appreciated the creative thinking and practical execution. The design brought our brand presence to life while making excellent use of the space.",
    client: "Illustrative sample",
    company: "Replace with approved client attribution",
  },
  {
    quote: "The fabrication and finishing were thoughtfully handled, and the final result reflected the quality we wanted for our project.",
    client: "Illustrative sample",
    company: "Replace with approved client attribution",
  },
  {
    quote: "Communication, coordination and the final presentation all came together smoothly. The result gave our activation a professional and memorable look.",
    client: "Illustrative sample",
    company: "Replace with approved client attribution",
  },
];

const AUTOPLAY_INTERVAL = 4000;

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
            A few sample reflections on the creative, design and production experience. Replace these drafts with approved client reviews before publishing.
          </p>
        </div>

        <div className="testimonial-stage" aria-live="polite" aria-atomic="true">
          <blockquote key={activeIndex} className="testimonial-card testimonial-card--wipe">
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
