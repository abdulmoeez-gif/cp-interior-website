"use client";

import React, { useEffect, useState } from "react";
import { heroSlides } from "@/data/portfolioData";
import { Eyebrow, Button, LinkButton, Icon } from "./CommonUI";

export function Hero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(
      () => setActive((current) => (current + 1) % heroSlides.length),
      6500
    );
    return () => window.clearInterval(timer);
  }, [paused]);

  const slide = heroSlides[active];
  const move = (delta: number) =>
    setActive((current) => (current + delta + heroSlides.length) % heroSlides.length);

  return (
    <section
      id="home"
      className="hero"
      aria-roledescription="carousel"
      aria-label="CP Interior featured work"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="hero-media" key={slide.src}>
        {slide.type === "video" ? (
          <video
            className="hero-media-item"
            src={slide.src}
            autoPlay
            muted
            loop
            playsInline
            aria-label="Creative production showcase video"
          />
        ) : (
          <img
            className="hero-media-item"
            src={slide.src}
            alt="Creative production and interior project showcase"
          />
        )}
      </div>
      <div className="hero-shade" />
      <div className="container hero-inner">
        <div className="hero-content" key={active}>
          <Eyebrow>{slide.eyebrow}</Eyebrow>
          <h1>{slide.title}</h1>
          <p>{slide.copy}</p>
          <div className="hero-actions">
            <LinkButton href="#work" className="primary">
              Explore Our Work <Icon name="arrow" size={16} />
            </LinkButton>
            <LinkButton href="#services" className="outline">
              Our Services
            </LinkButton>
          </div>
        </div>
        <div className="hero-controls">
          <span>
            {String(active + 1).padStart(2, "0")} / {String(heroSlides.length).padStart(2, "0")}
          </span>
          <Button ariaLabel="Previous slide" onClick={() => move(-1)}>
            ←
          </Button>
          <Button ariaLabel="Next slide" onClick={() => move(1)}>
            →
          </Button>
          <div className="hero-dots" role="group" aria-label="Choose carousel slide">
            {heroSlides.map((item, index) => (
              <button
                key={item.src}
                type="button"
                className={index === active ? "hero-dot active" : "hero-dot"}
                aria-label={`Go to slide ${index + 1}`}
                aria-pressed={index === active}
                onClick={() => setActive(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
